import { useState } from "react";
import { ChevronDown, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";

interface JSONViewerProps {
  data: any;
  label?: string;
}

export default function JSONViewer({ data, label = "View JSON" }: JSONViewerProps) {
  const [isExpanded, setIsExpanded] = useState(false);

  const formatJSON = (obj: any) => {
    try {
      return JSON.stringify(obj, null, 2);
    } catch {
      return String(obj);
    }
  };

  return (
    <div className="space-y-2">
      <Button
        variant="ghost"
        size="sm"
        onClick={() => setIsExpanded(!isExpanded)}
        className="gap-2"
        data-testid="button-toggle-json"
      >
        {isExpanded ? <ChevronDown className="w-4 h-4" /> : <ChevronRight className="w-4 h-4" />}
        {label}
      </Button>
      {isExpanded && (
        <pre 
          className="bg-muted p-4 rounded-lg overflow-auto max-h-96 text-xs font-mono"
          data-testid="text-json-content"
        >
          {formatJSON(data)}
        </pre>
      )}
    </div>
  );
}
