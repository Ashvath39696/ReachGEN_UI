import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Form, FormControl, FormDescription, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Loader2 } from "lucide-react";
import CompanyCard from "@/components/CompanyCard";
import { useToast } from "@/hooks/use-toast";
import { apiRequest } from "@/lib/queryClient";

const formSchema = z.object({
  productName: z.string().min(1, "Product name is required"),
  description: z.string().min(10, "Description must be at least 10 characters"),
  features: z.string().min(1, "At least one feature is required"),
  competitors: z.string().min(1, "At least one competitor is required"),
});

type FormValues = z.infer<typeof formSchema>;

interface CompanyResult {
  name: string;
  priority: "High" | "Medium" | "Low";
  url: string;
  summary: string;
}

export default function Agents() {
  const [isLoading, setIsLoading] = useState(false);
  const [results, setResults] = useState<CompanyResult[] | null>(null);
  const { toast } = useToast();

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      productName: "",
      description: "",
      features: "",
      competitors: "",
    },
  });

  const onSubmit = async (values: FormValues) => {
    setIsLoading(true);
    console.log("Form submitted:", values);

    try {
      const payload = {
        product_name: values.productName,
        description: values.description,
        features: values.features.split(',').map(f => f.trim()),
        competitors: values.competitors.split(',').map(c => c.trim()),
      };

      const res = await apiRequest("POST", "/api/run-marketer-graph", payload);
      const response = await res.json();

      // Parse the response and extract company data
      const resultData = response.result || {};
      
      // Transform the API response into CompanyResult format
      const companies: CompanyResult[] = [];
      
      // Handle high priority companies
      if (resultData.high_priority_companies) {
        resultData.high_priority_companies.forEach((company: any) => {
          companies.push({
            name: company.name || company,
            priority: "High",
            url: company.url || company.website || "#",
            summary: company.summary || company.description || "High priority prospect identified by AI analysis",
          });
        });
      }

      // Handle medium priority companies
      if (resultData.medium_priority_companies) {
        resultData.medium_priority_companies.forEach((company: any) => {
          companies.push({
            name: company.name || company,
            priority: "Medium",
            url: company.url || company.website || "#",
            summary: company.summary || company.description || "Medium priority prospect with potential fit",
          });
        });
      }

      // Handle low priority companies
      if (resultData.low_priority_companies) {
        resultData.low_priority_companies.forEach((company: any) => {
          companies.push({
            name: company.name || company,
            priority: "Low",
            url: company.url || company.website || "#",
            summary: company.summary || company.description || "Lower priority prospect for future consideration",
          });
        });
      }

      setResults(companies);
      
      toast({
        title: "Analysis Complete",
        description: `Found ${companies.length} potential prospects`,
      });
    } catch (error: any) {
      console.error("Error running marketer graph:", error);
      toast({
        title: "Error",
        description: error.message || "Failed to run analysis. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleNewSearch = () => {
    setResults(null);
    form.reset();
  };

  return (
    <div className="min-h-screen pt-24 pb-16">
      <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-16 space-y-12">
        <div className="space-y-4">
          <h1 className="text-3xl md:text-4xl font-bold">Run Marketer Graph</h1>
          <p className="text-lg text-muted-foreground">
            Enter your product details to discover and prioritize potential prospects using AI-powered analysis.
          </p>
        </div>

        <Card className="max-w-2xl mx-auto">
          <CardHeader>
            <CardTitle>Product Information</CardTitle>
            <CardDescription>
              Provide details about your product to help our AI agents identify the best prospects
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                <FormField
                  control={form.control}
                  name="productName"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Product Name</FormLabel>
                      <FormControl>
                        <Input 
                          placeholder="e.g., Enterprise Analytics Platform" 
                          {...field}
                          data-testid="input-product-name"
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="description"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Description</FormLabel>
                      <FormControl>
                        <Textarea
                          placeholder="Describe what your product does and its key value propositions..."
                          className="min-h-32 resize-none"
                          {...field}
                          data-testid="input-description"
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="features"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Features</FormLabel>
                      <FormControl>
                        <Input
                          placeholder="e.g., Real-time analytics, AI insights, Custom dashboards"
                          {...field}
                          data-testid="input-features"
                        />
                      </FormControl>
                      <FormDescription>
                        Enter features separated by commas
                      </FormDescription>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="competitors"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Competitor Companies</FormLabel>
                      <FormControl>
                        <Input
                          placeholder="e.g., Tableau, PowerBI, Looker"
                          {...field}
                          data-testid="input-competitors"
                        />
                      </FormControl>
                      <FormDescription>
                        Enter competitor names separated by commas
                      </FormDescription>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <Button 
                  type="submit" 
                  className="w-full" 
                  disabled={isLoading}
                  data-testid="button-submit"
                >
                  {isLoading ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      Analyzing...
                    </>
                  ) : (
                    "Run Analysis"
                  )}
                </Button>
              </form>
            </Form>
          </CardContent>
        </Card>

        {results && (
          <div className="space-y-8">
            <div className="flex items-center justify-between">
              <h2 className="text-2xl font-bold">Prioritized Companies</h2>
              <Button variant="outline" onClick={handleNewSearch} data-testid="button-new-search">
                New Search
              </Button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {results.map((company, index) => (
                <CompanyCard key={index} {...company} />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
