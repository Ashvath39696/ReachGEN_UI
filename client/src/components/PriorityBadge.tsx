import { Badge } from "@/components/ui/badge";

type PriorityLevel = "High" | "Medium" | "Low";

interface PriorityBadgeProps {
  priority: PriorityLevel;
}

export default function PriorityBadge({ priority }: PriorityBadgeProps) {
  const colors = {
    High: "bg-priority-high/10 text-priority-high border-priority-high/20",
    Medium: "bg-priority-medium/10 text-priority-medium border-priority-medium/20",
    Low: "bg-priority-low/10 text-priority-low border-priority-low/20",
  };

  return (
    <Badge 
      variant="outline" 
      className={`${colors[priority]} font-semibold`}
      data-testid={`badge-priority-${priority.toLowerCase()}`}
    >
      {priority}
    </Badge>
  );
}
