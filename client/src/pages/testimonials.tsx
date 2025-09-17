import { useQuery } from "@tanstack/react-query";
import TestimonialCard from "@/components/testimonial-card";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Link } from "wouter";
import type { Testimonial } from "@shared/schema";
import { Heart, Star, TrendingUp, Users, Award, CheckCircle } from "lucide-react";

export default function Testimonials() {
  const { data: testimonials = [], isLoading } = useQuery<Testimonial[]>({
    queryKey: ["/api/testimonials"],
  });

  const stats = [
    {
      icon: <Star className="w-8 h-8 text-accent" />,
      value: "4.9/5",
      label: "Average Rating",
      description: "Based on 500+ reviews"
    },
    {
      icon: <Users className="w-8 h-8 text-primary" />,
      value: "98%",
      label: "Satisfaction Rate",
      description: "Patient satisfaction score"
    },
    {
      icon: <TrendingUp className="w-8 h-8 text-green-600" />,
      value: "95%",
      label: "Success Rate",
      description: "Successful procedures"
    }
  ];

  const results = [
    {
      metric: "20/20 Vision Achieved",
      percentage: 95,
      description: "Patients achieving perfect vision after LASIK"
    },
    {
      metric: "No Glasses Needed",
      percentage: 92,
      description: "Patients no longer requiring glasses"
    },
    {
      metric: "Would Recommend",
      percentage: 98,
      description: "Patients who would recommend Dr. Didi"
    },
    {
      metric: "Procedure Satisfaction",
      percentage: 97,
      description: "Overall satisfaction with treatment"
    }
  ];

  const successStories = [
    {
      name: "Maria Garcia",
      age: 34,
      procedure: "LASIK Surgery",
      beforeVision: "20/400",
      afterVision: "20/15",
      story: "After years of thick glasses, LASIK gave me the freedom I never knew I was missing. The procedure was quick and painless, and the results exceeded my expectations.",
      imageUrl: "https://images.unsplash.com/photo-1494790108755-2616b612b562?w=150&h=150&fit=crop&crop=face"
    },
    {
      name: "John Mitchell",
      age: 67,
      procedure: "Cataract Surgery",
      beforeVision: "Cloudy vision",
      afterVision: "20/20",
      story: "Dr. Didi's expertise in cataract surgery restored my vision completely. The advanced IOL technology gave me better vision than I had in my 40s.",
      imageUrl: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face"
    },
    {
      name: "Lisa Thompson",
      age: 45,
      procedure: "Retinal Treatment",
      beforeVision: "Distorted vision",
      afterVision: "Normal vision",
      story: "The early detection and treatment of my macular condition saved my sight. Dr. Didi's careful monitoring and advanced treatment options were life-changing.",
      imageUrl: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face"
    }
  ];

  if (isLoading) {
    return (
      <div className="pt-24 min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
          <p className="text-muted-foreground">Loading testimonials...</p>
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
            <Heart className="text-primary mr-2 w-4 h-4" />
            <span className="text-primary text-sm font-medium">Patient Stories</span>
          </div>
          <h1 className="font-serif text-4xl md:text-6xl font-bold text-foreground mb-6">
            Life-Changing <span className="text-primary">Results</span>
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto mb-8">
            Read what our patients say about their transformative experiences and discover how 
            Dr. Didi's expertise has changed their lives.
          </p>
          <Link href="/contact">
            <Button size="lg" data-testid="button-schedule-consultation">
              Start Your Journey
            </Button>
          </Link>
        </div>
      </section>

      {/* Statistics */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-background">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="font-serif text-4xl font-bold text-foreground mb-6">
              Proven <span className="text-primary">Excellence</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Our commitment to excellence is reflected in our outstanding patient outcomes and satisfaction rates.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {stats.map((stat, index) => (
              <Card key={index} className="text-center">
                <CardContent className="p-8">
                  <div className="mb-6 flex justify-center">
                    {stat.icon}
                  </div>
                  <div className="text-4xl font-bold text-foreground mb-2">{stat.value}</div>
                  <h3 className="font-semibold text-lg mb-2">{stat.label}</h3>
                  <p className="text-muted-foreground text-sm">{stat.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Patient Testimonials */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-muted">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="font-serif text-4xl font-bold text-foreground mb-6">
              What Our <span className="text-primary">Patients Say</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Real stories from real patients who have experienced the life-changing benefits of our care.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {testimonials.map((testimonial) => (
              <TestimonialCard key={testimonial.id} testimonial={testimonial} />
            ))}
          </div>
        </div>
      </section>

      {/* Success Stories */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-background">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="font-serif text-4xl font-bold text-foreground mb-6">
              Success <span className="text-primary">Stories</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Detailed case studies showing the transformative impact of our treatments.
            </p>
          </div>

          <div className="space-y-16">
            {successStories.map((story, index) => (
              <Card key={index} className="overflow-hidden">
                <CardContent className="p-0">
                  <div className="grid lg:grid-cols-2 gap-0">
                    <div className="p-8 lg:p-12">
                      <div className="flex items-center space-x-4 mb-6">
                        <img 
                          src={story.imageUrl} 
                          alt={`${story.name} success story`} 
                          className="w-16 h-16 rounded-full object-cover"
                          data-testid={`img-success-story-${story.name.toLowerCase().replace(/\s+/g, '-')}`}
                        />
                        <div>
                          <h3 className="font-serif text-xl font-semibold text-foreground">{story.name}</h3>
                          <p className="text-muted-foreground">Age {story.age} • {story.procedure}</p>
                        </div>
                      </div>

                      <div className="grid sm:grid-cols-2 gap-4 mb-6">
                        <div className="bg-red-50 p-4 rounded-lg">
                          <h4 className="font-medium text-foreground mb-1">Before Treatment</h4>
                          <p className="text-red-600 font-semibold">{story.beforeVision}</p>
                        </div>
                        <div className="bg-green-50 p-4 rounded-lg">
                          <h4 className="font-medium text-foreground mb-1">After Treatment</h4>
                          <p className="text-green-600 font-semibold">{story.afterVision}</p>
                        </div>
                      </div>

                      <blockquote className="text-muted-foreground italic text-lg leading-relaxed">
                        "{story.story}"
                      </blockquote>
                    </div>

                    <div className="bg-muted p-8 lg:p-12 flex items-center justify-center">
                      <div className="text-center">
                        <Award className="w-16 h-16 text-accent mx-auto mb-4" />
                        <h4 className="font-serif text-2xl font-semibold text-foreground mb-2">
                          Successful Outcome
                        </h4>
                        <p className="text-muted-foreground">
                          Another life transformed through expert care
                        </p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Results Analytics */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-muted">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="font-serif text-4xl font-bold text-foreground mb-6">
              Treatment <span className="text-primary">Results</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Measurable outcomes that demonstrate our commitment to excellence.
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <img 
                src="https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=600&h=400&fit=crop" 
                alt="Vision improvement statistics and charts" 
                className="w-full h-auto rounded-2xl shadow-xl"
                data-testid="img-results-analytics"
              />
            </div>

            <div className="space-y-8">
              <div>
                <h3 className="font-serif text-2xl font-semibold text-foreground mb-6">
                  Outcome Measurements
                </h3>
                <p className="text-muted-foreground mb-8">
                  Our success is measured by the tangible improvements in our patients' vision and quality of life.
                </p>
              </div>

              <div className="space-y-6">
                {results.map((result, index) => (
                  <div key={index} className="space-y-3">
                    <div className="flex justify-between items-center">
                      <span className="font-medium text-foreground">{result.metric}</span>
                      <span className="font-bold text-foreground">{result.percentage}%</span>
                    </div>
                    <Progress 
                      value={result.percentage} 
                      className="h-3"
                    />
                    <p className="text-sm text-muted-foreground">{result.description}</p>
                  </div>
                ))}
              </div>

              <div className="bg-primary/5 p-6 rounded-xl">
                <div className="flex items-center space-x-3 mb-3">
                  <CheckCircle className="w-6 h-6 text-primary" />
                  <h4 className="font-semibold text-foreground">Quality Commitment</h4>
                </div>
                <p className="text-muted-foreground">
                  We track and analyze every procedure to ensure continuous improvement and 
                  maintain the highest standards of care.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-primary/5">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="font-serif text-4xl font-bold text-foreground mb-6">
            Ready to Join Our <span className="text-primary">Success Stories?</span>
          </h2>
          <p className="text-xl text-muted-foreground mb-8">
            Take the first step towards transforming your vision and improving your quality of life.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/contact">
              <Button size="lg" data-testid="button-book-consultation">
                Schedule Your Consultation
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
