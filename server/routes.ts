import type { Express } from "express";
import { createServer, type Server } from "http";
import axios from "axios";

const FASTAPI_BASE_URL = process.env.FASTAPI_URL || "http://127.0.0.1:8000";

export async function registerRoutes(app: Express): Promise<Server> {
  // Proxy endpoint for running marketer graph
  app.post("/api/run-marketer-graph", async (req, res) => {
    try {
      const response = await axios.post(`${FASTAPI_BASE_URL}/run_marketer_graph`, req.body);
      res.json(response.data);
    } catch (error: any) {
      console.error("Error calling /run_marketer_graph:", error.message);
      res.status(error.response?.status || 500).json({
        error: error.response?.data || "Failed to run marketer graph"
      });
    }
  });

  // Proxy endpoint for fetching all traces
  app.get("/api/evaluation/traces", async (req, res) => {
    try {
      const response = await axios.get(`${FASTAPI_BASE_URL}/evaluation/traces`);
      res.json(response.data);
    } catch (error: any) {
      console.error("Error calling /evaluation/traces:", error.message);
      res.status(error.response?.status || 500).json({
        error: error.response?.data || "Failed to fetch traces"
      });
    }
  });

  // Proxy endpoint for fetching categories
  app.get("/api/evaluation/categories", async (req, res) => {
    try {
      const response = await axios.get(`${FASTAPI_BASE_URL}/evaluation/categories`);
      res.json(response.data);
    } catch (error: any) {
      console.error("Error calling /evaluation/categories:", error.message);
      res.status(error.response?.status || 500).json({
        error: error.response?.data || "Failed to fetch categories"
      });
    }
  });

  // Proxy endpoint for fetching traces by category
  app.get("/api/evaluation/traces-by-category/:category", async (req, res) => {
    try {
      const { category } = req.params;
      const response = await axios.get(`${FASTAPI_BASE_URL}/evaluation/traces-by-category/${category}`);
      res.json(response.data);
    } catch (error: any) {
      console.error("Error calling /evaluation/traces-by-category:", error.message);
      res.status(error.response?.status || 500).json({
        error: error.response?.data || "Failed to fetch traces by category"
      });
    }
  });

  // Proxy endpoint for updating trace category
  app.post("/api/evaluation/update-category", async (req, res) => {
    try {
      const response = await axios.post(`${FASTAPI_BASE_URL}/evaluation/update-category`, req.body);
      res.json(response.data);
    } catch (error: any) {
      console.error("Error calling /evaluation/update-category:", error.message);
      res.status(error.response?.status || 500).json({
        error: error.response?.data || "Failed to update category"
      });
    }
  });

  // Proxy endpoint for updating trace evaluation
  app.post("/api/evaluation/update-evaluation", async (req, res) => {
    try {
      const response = await axios.post(`${FASTAPI_BASE_URL}/evaluation/update-evaluation`, req.body);
      res.json(response.data);
    } catch (error: any) {
      console.error("Error calling /evaluation/update-evaluation:", error.message);
      res.status(error.response?.status || 500).json({
        error: error.response?.data || "Failed to update evaluation"
      });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
