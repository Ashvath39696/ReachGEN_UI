import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { ExternalLink } from "lucide-react";
import PriorityBadge from "./PriorityBadge";

interface CompanyCardProps {
  name: string;
  priority: "High" | "Medium" | "Low";
  url?: string;
  summary?: string;
}

export default function CompanyCard({ name, priority, url, summary }: CompanyCardProps) {
  return (
    <Card className="hover-elevate" data-testid={`card-company-${name.toLowerCase().replace(/\s/g, '-')}`}>
      <CardHeader className="flex flex-row items-start justify-between gap-4 space-y-0 pb-4">
        <h3 className="text-lg font-semibold" data-testid="text-company-name">{name}</h3>
        <PriorityBadge priority={priority} />
      </CardHeader>
      <CardContent className="space-y-3">
        {summary && (
          <p className="text-sm text-muted-foreground line-clamp-3" data-testid="text-company-summary">
            {summary}
          </p>
        )}
        {url && (
          <a
            href={url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-sm text-primary hover:underline"
            data-testid="link-company-url"
          >
            Visit Website
            <ExternalLink className="w-4 h-4" />
          </a>
        )}
      </CardContent>
    </Card>
  );
}
