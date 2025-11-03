from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
import sys, os, json
from datetime import datetime

from langfuse import Langfuse
sys.path.append(os.path.abspath(os.path.join(os.path.dirname(__file__), "../..")))
from src.graphs.marketer_graph import marketer_graph
from pydantic import BaseModel
import mysql.connector
from mysql.connector import Error
from typing import Optional

#from src.graphs.marketer_graph import app as marketer_app
from src.config.langfuse_config import langfuse_trace_context, get_trace_callback_config

# -------------------------------------------------------------------
# FASTAPI APP CONFIG
# -------------------------------------------------------------------
app = FastAPI(title="Langfuse Trace Evaluator API")
langfuse = Langfuse()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # frontend runs locally
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# -------------------------------------------------------------------
# DATABASE CONFIG
# -------------------------------------------------------------------
MYSQL_CONFIG = {
    "host": "localhost",
    "port": 3307,
    "user": "admin",
    "password": "admin123",
    "database": "ReachGen_AI_DB"
}

# -------------------------------------------------------------------
# MODELS
# -------------------------------------------------------------------
class CategoryUpdate(BaseModel):
    trace_id: str
    category: str

class EvaluationUpdate(BaseModel):
    trace_id: str
    evaluation_status: str
    evaluation_comment: Optional[str] = None

# -------------------------------------------------------------------
# UTILS
# -------------------------------------------------------------------
def get_connection():
    try:
        conn = mysql.connector.connect(**MYSQL_CONFIG)
        return conn
    except Error as e:
        print("❌ DB Connection Error:", e)
        return None

# -------------------------------------------------------------------
# API ENDPOINTS
# -------------------------------------------------------------------

@app.get("/evaluation/traces")
def get_all_traces():
    conn = get_connection()
    if not conn:
        return {"error": "Database connection failed."}

    cur = conn.cursor(dictionary=True)
    cur.execute("""
        SELECT id, name, timestamp, input, output, metadata, category,
               evaluation_status, evaluation_comment
        FROM langfuse_traces
        ORDER BY timestamp DESC
        LIMIT 50;
    """)
    data = cur.fetchall()
    cur.close()
    conn.close()
    return data


@app.get("/evaluation/categories")
def get_categories():
    conn = get_connection()
    cur = conn.cursor()
    cur.execute("SELECT DISTINCT category FROM langfuse_traces WHERE category IS NOT NULL;")
    cats = [r[0] for r in cur.fetchall()]
    cur.close()
    conn.close()
    return cats


@app.get("/evaluation/traces-by-category/{category}")
def traces_by_category(category: str):
    conn = get_connection()
    cur = conn.cursor(dictionary=True)
    cur.execute("""
        SELECT id, name, timestamp, input, output, metadata, category,
               evaluation_status, evaluation_comment
        FROM langfuse_traces
        WHERE category = %s
        ORDER BY timestamp DESC;
    """, (category,))
    rows = cur.fetchall()
    cur.close()
    conn.close()
    return rows


@app.post("/evaluation/update-category")
def update_category(data: CategoryUpdate):
    conn = get_connection()
    cur = conn.cursor()
    cur.execute("UPDATE langfuse_traces SET category=%s WHERE id=%s;", (data.category, data.trace_id))
    conn.commit()
    cur.close()
    conn.close()
    return {"message": "✅ Category updated successfully."}


@app.post("/evaluation/update-evaluation")
def update_evaluation(data: EvaluationUpdate):
    conn = get_connection()
    cur = conn.cursor()
    cur.execute("""
        UPDATE langfuse_traces
        SET evaluation_status = %s,
            evaluation_comment = %s
        WHERE id = %s;
    """, (data.evaluation_status, data.evaluation_comment, data.trace_id))
    conn.commit()
    cur.close()
    conn.close()
    return {"message": "✅ Evaluation updated successfully."}


@app.post("/run_marketer_graph")
def run_marketer_graph(payload: dict):
    """
    Run the marketer graph end-to-end using Langfuse unified tracing context.
    """
    try:
        with langfuse_trace_context(
            name="🧠-marketer_graph_run",
            input_data=payload,
            metadata={
                "component": "api_entry",
                "timestamp": datetime.utcnow().isoformat(),
            }
        ) as (trace_id, span):

            # Build the input state for LangGraph execution
            initial_state = {"product_data": payload}
            if trace_id:
                initial_state["trace_id"] = trace_id

            # Run the marketer graph pipeline
            result = marketer_graph.invoke(
                initial_state,
                config=get_trace_callback_config(trace_id)
            )

            # Log and update trace output
            if span:
                span.update_trace(output=result)

            return {"status": "success", "trace_id": trace_id, "result": result}

    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))