import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Loader2, Save, Search } from "lucide-react";
import JSONViewer from "@/components/JSONViewer";
import { useToast } from "@/hooks/use-toast";
import { apiRequest } from "@/lib/queryClient";

interface Trace {
  id: string;
  name: string;
  timestamp: string;
  input: any;
  output: any;
  metadata?: any;
  category?: string;
  evaluation_status?: string;
  evaluation_comment?: string;
}

export default function Evaluation() {
  const [isLoading, setIsLoading] = useState(false);
  const [traces, setTraces] = useState<Trace[]>([]);
  const [categories, setCategories] = useState<string[]>([]);
  const [categoryFilter, setCategoryFilter] = useState<string>("all");
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const { toast } = useToast();

  const fetchAllTraces = async () => {
    setIsLoading(true);
    try {
      const res = await fetch("/api/evaluation/traces", {
        credentials: "include",
      });
      
      if (!res.ok) {
        throw new Error(`Failed to fetch traces: ${res.statusText}`);
      }
      
      const data = await res.json();
      setTraces(Array.isArray(data) ? data : []);
      
      toast({
        title: "Traces Loaded",
        description: `Fetched ${Array.isArray(data) ? data.length : 0} traces`,
      });
    } catch (error: any) {
      console.error("Error fetching traces:", error);
      toast({
        title: "Error",
        description: "Failed to fetch traces. Please check if the backend is running.",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  const fetchCategories = async () => {
    try {
      const res = await fetch("/api/evaluation/categories", {
        credentials: "include",
      });
      
      if (res.ok) {
        const data = await res.json();
        setCategories(Array.isArray(data) ? data : []);
      }
    } catch (error) {
      console.error("Error fetching categories:", error);
    }
  };

  useEffect(() => {
    fetchCategories();
  }, []);

  const handleSave = async (trace: Trace) => {
    try {
      // Update category
      if (trace.category) {
        await apiRequest("POST", "/api/evaluation/update-category", {
          trace_id: trace.id,
          category: trace.category,
        });
      }

      // Update evaluation
      if (trace.evaluation_status) {
        await apiRequest("POST", "/api/evaluation/update-evaluation", {
          trace_id: trace.id,
          evaluation_status: trace.evaluation_status,
          evaluation_comment: trace.evaluation_comment || null,
        });
      }

      toast({
        title: "Saved",
        description: "Trace evaluation updated successfully",
      });
    } catch (error: any) {
      console.error("Error saving trace:", error);
      toast({
        title: "Error",
        description: "Failed to save changes. Please try again.",
        variant: "destructive",
      });
    }
  };

  const handleCategoryChange = (traceId: string, category: string) => {
    setTraces(prev =>
      prev.map(t => (t.id === traceId ? { ...t, category } : t))
    );
  };

  const handleStatusChange = (traceId: string, status: string) => {
    setTraces(prev =>
      prev.map(t => (t.id === traceId ? { ...t, evaluation_status: status } : t))
    );
  };

  const handleCommentChange = (traceId: string, comment: string) => {
    setTraces(prev =>
      prev.map(t => (t.id === traceId ? { ...t, evaluation_comment: comment } : t))
    );
  };

  const filteredTraces = traces.filter(trace => {
    if (categoryFilter !== "all" && trace.category !== categoryFilter) return false;
    if (statusFilter !== "all" && trace.evaluation_status !== statusFilter) return false;
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      return (
        trace.name?.toLowerCase().includes(query) ||
        trace.id?.toLowerCase().includes(query)
      );
    }
    return true;
  });

  return (
    <div className="min-h-screen pt-24 pb-16">
      <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-16 space-y-8">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-2">
            <h1 className="text-3xl md:text-4xl font-bold">Langfuse Trace Evaluator</h1>
            <p className="text-lg text-muted-foreground">
              Review and evaluate AI agent execution traces
            </p>
          </div>
          <div className="flex gap-4">
            <Button
              onClick={fetchAllTraces}
              disabled={isLoading}
              data-testid="button-fetch-traces"
            >
              {isLoading ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Loading...
                </>
              ) : (
                "Fetch All Traces"
              )}
            </Button>
          </div>
        </div>

        {traces.length > 0 && (
          <Card>
            <CardContent className="pt-6">
              <div className="flex flex-col md:flex-row gap-4 mb-6">
                <div className="flex-1 relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                  <Input
                    placeholder="Search traces..."
                    className="pl-10"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    data-testid="input-search"
                  />
                </div>
                <Select value={categoryFilter} onValueChange={setCategoryFilter}>
                  <SelectTrigger className="w-full md:w-48" data-testid="select-category-filter">
                    <SelectValue placeholder="Filter by Category" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Categories</SelectItem>
                    {categories.map(cat => (
                      <SelectItem key={cat} value={cat}>{cat}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                <Select value={statusFilter} onValueChange={setStatusFilter}>
                  <SelectTrigger className="w-full md:w-48" data-testid="select-status-filter">
                    <SelectValue placeholder="Filter by Status" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Statuses</SelectItem>
                    <SelectItem value="Pending">Pending</SelectItem>
                    <SelectItem value="Correct">Correct</SelectItem>
                    <SelectItem value="Wrong">Wrong</SelectItem>
                  </SelectContent>
                </Select>
                {(categoryFilter !== "all" || statusFilter !== "all" || searchQuery) && (
                  <Button
                    variant="outline"
                    onClick={() => {
                      setCategoryFilter("all");
                      setStatusFilter("all");
                      setSearchQuery("");
                    }}
                    data-testid="button-clear-filters"
                  >
                    Clear Filters
                  </Button>
                )}
              </div>

              <div className="space-y-6">
                {filteredTraces.map((trace) => (
                  <Card key={trace.id} data-testid={`card-trace-${trace.id}`}>
                    <CardContent className="pt-6 space-y-4">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                          <p className="text-sm text-muted-foreground">Trace ID</p>
                          <p className="font-mono text-sm" data-testid="text-trace-id">{trace.id}</p>
                        </div>
                        <div>
                          <p className="text-sm text-muted-foreground">Name</p>
                          <p className="font-medium" data-testid="text-trace-name">{trace.name}</p>
                        </div>
                        <div>
                          <p className="text-sm text-muted-foreground">Timestamp</p>
                          <p className="text-sm" data-testid="text-trace-timestamp">
                            {new Date(trace.timestamp).toLocaleString()}
                          </p>
                        </div>
                        <div>
                          <p className="text-sm text-muted-foreground mb-2">Category</p>
                          <Select
                            value={trace.category || "uncategorized"}
                            onValueChange={(value) => handleCategoryChange(trace.id, value)}
                          >
                            <SelectTrigger data-testid={`select-category-${trace.id}`}>
                              <SelectValue placeholder="Select category" />
                            </SelectTrigger>
                            <SelectContent>
                              {categories.map(cat => (
                                <SelectItem key={cat} value={cat}>{cat}</SelectItem>
                              ))}
                              <SelectItem value="uncategorized">Uncategorized</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                        <div>
                          <p className="text-sm text-muted-foreground mb-2">Evaluation Status</p>
                          <Select
                            value={trace.evaluation_status || "unset"}
                            onValueChange={(value) => handleStatusChange(trace.id, value)}
                          >
                            <SelectTrigger data-testid={`select-status-${trace.id}`}>
                              <SelectValue placeholder="Select status" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="Pending">Pending</SelectItem>
                              <SelectItem value="Correct">Correct</SelectItem>
                              <SelectItem value="Wrong">Wrong</SelectItem>
                              <SelectItem value="unset">Not Set</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                      </div>

                      <div>
                        <p className="text-sm text-muted-foreground mb-2">Evaluation Comment</p>
                        <Textarea
                          value={trace.evaluation_comment || ""}
                          onChange={(e) => handleCommentChange(trace.id, e.target.value)}
                          placeholder="Add evaluation notes..."
                          className="resize-none"
                          data-testid={`input-comment-${trace.id}`}
                        />
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <JSONViewer data={trace.input} label="View Input" />
                        <JSONViewer data={trace.output} label="View Output" />
                      </div>

                      <Button
                        onClick={() => handleSave(trace)}
                        className="w-full md:w-auto"
                        data-testid={`button-save-${trace.id}`}
                      >
                        <Save className="mr-2 h-4 w-4" />
                        Save Changes
                      </Button>
                    </CardContent>
                  </Card>
                ))}
              </div>

              {filteredTraces.length === 0 && (
                <div className="text-center py-12 text-muted-foreground">
                  No traces found matching your filters
                </div>
              )}
            </CardContent>
          </Card>
        )}

        {traces.length === 0 && !isLoading && (
          <Card>
            <CardContent className="py-12">
              <div className="text-center space-y-4">
                <p className="text-lg text-muted-foreground">
                  No traces loaded yet. Click "Fetch All Traces" to get started.
                </p>
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}
