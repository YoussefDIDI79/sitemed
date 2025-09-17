import { Card, CardContent } from "@/components/ui/card";
import { ArrowRight } from "lucide-react";

interface ServiceCardProps {
  title: string;
  description: string;
  imageUrl: string;
  icon: React.ReactNode;
}

export default function ServiceCard({ title, description, imageUrl, icon }: ServiceCardProps) {
  return (
    <Card className="group rounded-2xl border border-border hover:shadow-xl transition-all duration-300 transform hover:scale-105">
      <CardContent className="p-8">
        <img 
          src={imageUrl} 
          alt={title} 
          className="w-full h-48 object-cover rounded-xl mb-6"
          data-testid={`img-service-${title.toLowerCase().replace(/\s+/g, '-')}`}
        />
        <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center mb-4">
          {icon}
        </div>
        <h3 className="font-serif text-xl font-semibold text-foreground mb-3">{title}</h3>
        <p className="text-muted-foreground mb-6">{description}</p>
        <div className="flex items-center text-primary font-medium group-hover:translate-x-1 transition-transform">
          <span>Learn More</span>
          <ArrowRight className="ml-2 w-4 h-4" />
        </div>
      </CardContent>
    </Card>
  );
}
