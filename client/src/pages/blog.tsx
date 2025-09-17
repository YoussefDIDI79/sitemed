import { useQuery } from "@tanstack/react-query";
import BlogCard from "@/components/blog-card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Link } from "wouter";
import type { BlogPost } from "@shared/schema";
import { BookOpen, Search, Calendar, TrendingUp, Eye, Heart } from "lucide-react";
import { useState } from "react";

export default function Blog() {
  const [searchTerm, setSearchTerm] = useState("");
  
  const { data: blogPosts = [], isLoading } = useQuery<BlogPost[]>({
    queryKey: ["/api/blog-posts"],
  });

  const filteredPosts = blogPosts.filter(post =>
    post.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    post.excerpt.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const categories = [
    { name: "Eye Health Tips", count: 12, color: "bg-primary" },
    { name: "LASIK Surgery", count: 8, color: "bg-accent" },
    { name: "Cataract Care", count: 6, color: "bg-green-600" },
    { name: "Pediatric Vision", count: 4, color: "bg-purple-600" },
    { name: "Technology Updates", count: 5, color: "bg-blue-600" }
  ];

  const featuredTopics = [
    {
      icon: <Eye className="w-8 h-8 text-primary" />,
      title: "Vision Correction",
      description: "Latest advances in LASIK and refractive surgery",
      count: 15
    },
    {
      icon: <Heart className="w-8 h-8 text-red-500" />,
      title: "Eye Health Prevention",
      description: "Tips for maintaining healthy vision throughout life",
      count: 12
    },
    {
      icon: <TrendingUp className="w-8 h-8 text-green-600" />,
      title: "Technology & Innovation",
      description: "Cutting-edge equipment and surgical techniques",
      count: 8
    }
  ];

  if (isLoading) {
    return (
      <div className="pt-24 min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
          <p className="text-muted-foreground">Loading articles...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="pt-24">
      {/* Hero Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-primary/10 to-accent/10">
        <div className="max-w-7xl mx-auto text-center">
          <div className="inline-flex items-center bg-white rounded-full px-4 py-2 mb-6">
            <BookOpen className="text-primary mr-2 w-4 h-4" />
            <span className="text-primary text-sm font-medium">Medical Blog</span>
          </div>
          <h1 className="font-serif text-4xl md:text-6xl font-bold text-foreground mb-6">
            Eye Health <span className="text-primary">Education</span>
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto mb-8">
            Stay informed with the latest insights, tips, and advances in eye care from Dr. Didi and 
            the world of ophthalmology.
          </p>
          
          {/* Search Bar */}
          <div className="max-w-2xl mx-auto relative">
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-muted-foreground w-5 h-5" />
            <Input
              type="text"
              placeholder="Search articles..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-12 pr-4 py-4 text-lg rounded-full"
              data-testid="input-search-articles"
            />
          </div>
        </div>
      </section>

      {/* Featured Topics */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-background">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="font-serif text-4xl font-bold text-foreground mb-6">
              Featured <span className="text-primary">Topics</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Explore our most popular eye health and vision care topics.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 mb-16">
            {featuredTopics.map((topic, index) => (
              <Card key={index} className="text-center hover:shadow-lg transition-shadow">
                <CardContent className="p-8">
                  <div className="mb-6 flex justify-center">
                    {topic.icon}
                  </div>
                  <h3 className="font-serif text-xl font-semibold mb-4">{topic.title}</h3>
                  <p className="text-muted-foreground mb-4">{topic.description}</p>
                  <Badge variant="secondary">{topic.count} articles</Badge>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-muted">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-4 gap-12">
            {/* Articles */}
            <div className="lg:col-span-3">
              <div className="flex items-center justify-between mb-8">
                <h2 className="font-serif text-3xl font-bold text-foreground">
                  Latest Articles
                </h2>
                <div className="text-muted-foreground">
                  {filteredPosts.length} article{filteredPosts.length !== 1 ? 's' : ''} found
                </div>
              </div>

              {filteredPosts.length === 0 ? (
                <Card className="text-center p-12">
                  <CardContent>
                    <Search className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
                    <h3 className="font-semibold text-lg mb-2">No articles found</h3>
                    <p className="text-muted-foreground mb-6">
                      Try adjusting your search terms or browse our featured topics.
                    </p>
                    <Button onClick={() => setSearchTerm("")}>
                      Clear Search
                    </Button>
                  </CardContent>
                </Card>
              ) : (
                <div className="grid md:grid-cols-2 gap-8">
                  {filteredPosts.map((post) => (
                    <BlogCard key={post.id} post={post} />
                  ))}
                </div>
              )}
            </div>

            {/* Sidebar */}
            <div className="space-y-8">
              {/* Categories */}
              <Card>
                <CardContent className="p-6">
                  <h3 className="font-serif text-xl font-semibold mb-6">Categories</h3>
                  <div className="space-y-4">
                    {categories.map((category, index) => (
                      <div key={index} className="flex items-center justify-between">
                        <div className="flex items-center space-x-3">
                          <div className={`w-3 h-3 rounded-full ${category.color}`}></div>
                          <span className="text-foreground">{category.name}</span>
                        </div>
                        <Badge variant="secondary">{category.count}</Badge>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Newsletter Signup */}
              <Card className="bg-primary text-primary-foreground">
                <CardContent className="p-6">
                  <h3 className="font-serif text-xl font-semibold mb-4">
                    Stay Updated
                  </h3>
                  <p className="mb-6 text-primary-foreground/90">
                    Get the latest eye health tips and updates delivered to your inbox.
                  </p>
                  <div className="space-y-4">
                    <Input 
                      placeholder="Enter your email" 
                      className="bg-white text-foreground"
                      data-testid="input-newsletter-email"
                    />
                    <Button 
                      variant="secondary" 
                      className="w-full"
                      data-testid="button-subscribe-newsletter"
                    >
                      Subscribe
                    </Button>
                  </div>
                </CardContent>
              </Card>

              {/* Popular Articles */}
              <Card>
                <CardContent className="p-6">
                  <h3 className="font-serif text-xl font-semibold mb-6">Popular This Week</h3>
                  <div className="space-y-4">
                    {blogPosts.slice(0, 3).map((post, index) => (
                      <div key={post.id} className="flex items-start space-x-3">
                        <div className="w-8 h-8 bg-primary text-white rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0">
                          {index + 1}
                        </div>
                        <div>
                          <h4 className="font-medium text-foreground text-sm leading-tight">
                            {post.title}
                          </h4>
                          <div className="flex items-center text-xs text-muted-foreground mt-1">
                            <Calendar className="w-3 h-3 mr-1" />
                            {new Date(post.publishedAt).toLocaleDateString()}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-primary/5">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="font-serif text-4xl font-bold text-foreground mb-6">
            Have Questions About <span className="text-primary">Your Eye Health?</span>
          </h2>
          <p className="text-xl text-muted-foreground mb-8">
            Schedule a consultation with Dr. Didi to discuss your specific concerns and treatment options.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/contact">
              <Button size="lg" data-testid="button-schedule-consultation">
                Schedule Consultation
              </Button>
            </Link>
            <Link href="/services">
              <Button variant="outline" size="lg">
                Learn About Our Services
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
