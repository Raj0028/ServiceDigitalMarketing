import { Card } from "@/components/ui/card";
import { Link } from "wouter";
import { ArrowRight } from "lucide-react";
import { type ReactNode } from "react";

interface PlatformCardProps {
  icon: ReactNode;
  name: string;
  description: string;
  path: string;
  color?: string;
}

export default function PlatformCard({ icon, name, description, path, color }: PlatformCardProps) {
  return (
    <Link href={path}>
      <Card 
        className="p-6 hover-elevate active-elevate-2 cursor-pointer transition-all duration-300 h-full flex flex-col"
        style={{ borderTopColor: color, borderTopWidth: '3px' }}
        data-testid={`card-platform-${path.slice(1)}`}
      >
        <div className="flex items-center gap-3 mb-4">
          <div className="text-3xl">{icon}</div>
          <h3 className="text-xl font-semibold text-card-foreground">{name}</h3>
        </div>
        
        <p className="text-muted-foreground text-sm mb-4 flex-1">
          {description}
        </p>
        
        <div className="flex items-center gap-2 text-primary font-medium text-sm">
          Learn More <ArrowRight className="h-4 w-4" />
        </div>
      </Card>
    </Link>
  );
}
