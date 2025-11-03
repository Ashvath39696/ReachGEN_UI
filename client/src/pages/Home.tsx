import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Bot, Search, Target } from "lucide-react";
import heroImage from "@assets/generated_images/AI_network_intelligence_visualization_8bb3c156.png";

export default function Home() {
  const features = [
    {
      icon: <Bot className="w-8 h-8 text-primary" />,
      title: "AI-Powered Agents",
      description: "Leverage advanced LLM agents to automate market research and identify high-value prospects automatically.",
    },
    {
      icon: <Search className="w-8 h-8 text-primary" />,
      title: "Intelligent Analysis",
      description: "Analyze company data, prioritize leads, and generate insights using cutting-edge AI technology.",
    },
    {
      icon: <Target className="w-8 h-8 text-primary" />,
      title: "Smart Prioritization",
      description: "Automatically categorize prospects by priority level to focus your efforts where they matter most.",
    },
  ];

  return (
    <div className="min-h-screen">
      <section className="min-h-screen flex items-center pt-16">
        <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-16 py-24">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <div className="space-y-6">
                <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight">
                  ReachGen — AI-Powered Prospect Intelligence
                </h1>
                <p className="text-lg md:text-xl text-muted-foreground leading-relaxed">
                  Transform your market research with intelligent automation. ReachGen uses advanced LLM agents to discover, analyze, and prioritize potential business prospects, helping you focus on opportunities that matter.
                </p>
              </div>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link href="/agents">
                  <Button size="lg" className="w-full sm:w-auto" data-testid="button-start-demo">
                    Start Demo
                  </Button>
                </Link>
              </div>
            </div>
            <div className="relative">
              <img
                src={heroImage}
                alt="AI-powered network intelligence visualization"
                className="rounded-xl shadow-2xl w-full"
                data-testid="img-hero"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="py-24 bg-card/30">
        <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-16">
          <div className="text-center mb-16 space-y-4">
            <h2 className="text-3xl md:text-4xl font-bold">How It Works</h2>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
              ReachGen streamlines your prospecting workflow with three powerful capabilities
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <Card key={index} className="hover-elevate" data-testid={`card-feature-${index}`}>
                <CardContent className="pt-6 space-y-4">
                  <div className="w-16 h-16 rounded-lg bg-primary/10 flex items-center justify-center">
                    {feature.icon}
                  </div>
                  <h3 className="text-xl font-semibold">{feature.title}</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    {feature.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
