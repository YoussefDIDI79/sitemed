import { Card, CardContent } from "@/components/ui/card";
import { Star } from "lucide-react";
import type { Testimonial } from "@shared/schema";

interface TestimonialCardProps {
  testimonial: Testimonial;
}

export default function TestimonialCard({ testimonial }: TestimonialCardProps) {
  return (
    <Card className="rounded-2xl border border-border">
      <CardContent className="p-8">
        <div className="flex items-center mb-6">
          <img 
            src={testimonial.imageUrl || `https://ui-avatars.com/api/?name=${encodeURIComponent(testimonial.name)}&background=1e40af&color=fff`} 
            alt={`${testimonial.name} testimonial`} 
            className="w-16 h-16 rounded-full object-cover mr-4"
            data-testid={`img-testimonial-${testimonial.name.toLowerCase().replace(/\s+/g, '-')}`}
          />
          <div>
            <h4 className="font-semibold text-foreground">{testimonial.name}</h4>
            <div className="flex text-accent">
              {Array.from({ length: testimonial.rating }).map((_, i) => (
                <Star key={i} className="w-4 h-4 fill-current" />
              ))}
            </div>
          </div>
        </div>
        <p className="text-muted-foreground italic mb-4">
          "{testimonial.testimonial}"
        </p>
        <div className="text-sm text-primary font-medium">{testimonial.service} Patient</div>
      </CardContent>
    </Card>
  );
}
