import { Card, CardContent } from "@/components/ui/card";
import { Calendar, ArrowRight } from "lucide-react";
import type { BlogPost } from "@shared/schema";
import { format } from "date-fns";

interface BlogCardProps {
  post: BlogPost;
}

export default function BlogCard({ post }: BlogCardProps) {
  return (
    <Card className="group rounded-2xl overflow-hidden border border-border hover:shadow-xl transition-all duration-300 transform hover:scale-105">
      <img 
        src={post.imageUrl} 
        alt={post.title} 
        className="w-full h-48 object-cover"
        data-testid={`img-blog-${post.title.toLowerCase().replace(/\s+/g, '-')}`}
      />
      <CardContent className="p-6">
        <div className="flex items-center text-sm text-muted-foreground mb-3">
          <Calendar className="mr-2 w-4 h-4" />
          <span>{format(new Date(post.publishedAt), "MMMM d, yyyy")}</span>
        </div>
        <h3 className="font-serif text-xl font-semibold text-foreground mb-3 group-hover:text-primary transition-colors">
          {post.title}
        </h3>
        <p className="text-muted-foreground mb-4">{post.excerpt}</p>
        <div className="flex items-center text-primary font-medium group-hover:translate-x-1 transition-transform">
          <span>Read More</span>
          <ArrowRight className="ml-2 w-4 h-4" />
        </div>
      </CardContent>
    </Card>
  );
}
