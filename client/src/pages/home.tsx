import HeroSection from "@/components/hero-section";
import ServiceCard from "@/components/service-card";
import TestimonialCard from "@/components/testimonial-card";
import BlogCard from "@/components/blog-card";
import AppointmentForm from "@/components/appointment-form";
import { useQuery } from "@tanstack/react-query";
import type { Testimonial, BlogPost } from "@shared/schema";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { 
  Zap, 
  Eye, 
  Search, 
  ClipboardCheck, 
  Droplet, 
  Heart,
  Microscope,
  GraduationCap,
  Tag,
  CheckCircle,
  UserRound,
  Stethoscope,
  BookOpen
} from "lucide-react";

export default function Home() {
  const { data: testimonials = [] } = useQuery<Testimonial[]>({
    queryKey: ["/api/testimonials"],
  });

  const { data: blogPosts = [] } = useQuery<BlogPost[]>({
    queryKey: ["/api/blog-posts"],
  });

  const services = [
    {
      title: "LASIK Surgery",
      description: "Advanced laser vision correction with the latest femtosecond laser technology for precise, safe results.",
      imageUrl: "https://images.unsplash.com/photo-1551601651-2a8555f1a136?w=600&h=400&fit=crop",
      icon: <Zap className="text-primary text-xl" />
    },
    {
      title: "Cataract Surgery",
      description: "State-of-the-art cataract removal with premium IOL options for optimal visual outcomes.",
      imageUrl: "https://images.unsplash.com/photo-1530026405186-ed1f139313f8?w=600&h=400&fit=crop",
      icon: <Eye className="text-primary text-xl" />
    },
    {
      title: "Retinal Care",
      description: "Comprehensive retinal diagnostics and treatment for macular degeneration, diabetic retinopathy.",
      imageUrl: "https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=600&h=400&fit=crop",
      icon: <Search className="text-primary text-xl" />
    },
    {
      title: "Comprehensive Exams",
      description: "Thorough eye health evaluations using advanced diagnostic equipment for early detection.",
      imageUrl: "https://images.unsplash.com/photo-1551601651-2a8555f1a136?w=600&h=400&fit=crop",
      icon: <ClipboardCheck className="text-primary text-xl" />
    },
    {
      title: "Glaucoma Treatment",
      description: "Advanced glaucoma management with cutting-edge treatments to preserve vision.",
      imageUrl: "https://images.unsplash.com/photo-1584515933487-779824d29309?w=600&h=400&fit=crop",
      icon: <Droplet className="text-primary text-xl" />
    },
    {
      title: "Pediatric Care",
      description: "Specialized eye care for children with gentle, age-appropriate examination techniques.",
      imageUrl: "https://images.unsplash.com/photo-1631815588090-d4bfec5b1ccb?w=600&h=400&fit=crop",
      icon: <Heart className="text-primary text-xl" />
    },
  ];

  return (
    <div>
      {/* Hero Section */}
      <HeroSection />

      {/* About Section Preview */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-background">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <div className="inline-flex items-center bg-secondary rounded-full px-4 py-2 mb-6">
              <UserRound className="text-primary mr-2 w-4 h-4" />
              <span className="text-primary text-sm font-medium">About Dr. Didi</span>
            </div>
            <h2 className="font-serif text-4xl md:text-5xl font-bold text-foreground mb-6">
              Excellence in <span className="text-primary">Ophthalmology</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Dedicated to providing the highest standard of eye care with cutting-edge technology and compassionate service.
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <img 
                src="https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=800&h=900&fit=crop" 
                alt="Dr. Didi in professional medical setting" 
                className="w-full h-auto rounded-2xl shadow-xl"
                data-testid="img-about-doctor"
              />
            </div>

            <div className="space-y-8">
              <div>
                <h3 className="font-serif text-2xl font-semibold text-foreground mb-4">Professional Background</h3>
                <p className="text-muted-foreground leading-relaxed mb-6">
                  Dr. Didi is a board-certified ophthalmologist with over 15 years of experience in comprehensive eye care. 
                  Graduated magna cum laude from Harvard Medical School and completed fellowship training in corneal and refractive surgery.
                </p>
                
                <div className="grid sm:grid-cols-2 gap-6">
                  <div className="bg-card p-6 rounded-xl border border-border">
                    <GraduationCap className="text-primary text-2xl mb-3" />
                    <h4 className="font-semibold text-foreground mb-2">Education</h4>
                    <p className="text-sm text-muted-foreground">Harvard Medical School<br />Johns Hopkins Residency</p>
                  </div>
                  <div className="bg-card p-6 rounded-xl border border-border">
                    <Tag className="text-primary text-2xl mb-3" />
                    <h4 className="font-semibold text-foreground mb-2">Certifications</h4>
                    <p className="text-sm text-muted-foreground">Board Certified<br />LASIK Specialist</p>
                  </div>
                </div>
              </div>

              <div>
                <h3 className="font-serif text-2xl font-semibold text-foreground mb-4">Medical Society Memberships</h3>
                <div className="space-y-3">
                  <div className="flex items-center space-x-3">
                    <CheckCircle className="text-primary w-5 h-5" />
                    <span className="text-muted-foreground">American Academy of Ophthalmology</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <CheckCircle className="text-primary w-5 h-5" />
                    <span className="text-muted-foreground">International Society of Refractive Surgery</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <CheckCircle className="text-primary w-5 h-5" />
                    <span className="text-muted-foreground">American Society of Cataract & Refractive Surgery</span>
                  </div>
                </div>
              </div>

              <Link href="/about">
                <Button className="w-full">Learn More About Dr. Didi</Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-muted">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <div className="inline-flex items-center bg-white rounded-full px-4 py-2 mb-6">
              <Stethoscope className="text-primary mr-2 w-4 h-4" />
              <span className="text-primary text-sm font-medium">Our Services</span>
            </div>
            <h2 className="font-serif text-4xl md:text-5xl font-bold text-foreground mb-6">
              Comprehensive <span className="text-primary">Eye Care</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              From routine eye exams to complex surgical procedures, we provide complete ophthalmological care.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <ServiceCard key={index} {...service} />
            ))}
          </div>

          <div className="text-center mt-12">
            <Link href="/services">
              <Button size="lg">View All Services</Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Technology Preview */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-background">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <div className="inline-flex items-center bg-secondary rounded-full px-4 py-2 mb-6">
              <Microscope className="text-primary mr-2 w-4 h-4" />
              <span className="text-primary text-sm font-medium">Advanced Technology</span>
            </div>
            <h2 className="font-serif text-4xl md:text-5xl font-bold text-foreground mb-6">
              State-of-the-Art <span className="text-primary">Equipment</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              We invest in the latest technology to provide the most accurate diagnoses and effective treatments.
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <img 
                src="https://images.unsplash.com/photo-1551601651-2a8555f1a136?w=800&h=600&fit=crop" 
                alt="Advanced LASIK laser equipment" 
                className="w-full h-auto rounded-2xl shadow-xl"
                data-testid="img-technology-preview"
              />
            </div>
            <div className="space-y-8">
              <div>
                <h3 className="font-serif text-3xl font-semibold text-foreground mb-4">Femtosecond Laser Technology</h3>
                <p className="text-muted-foreground leading-relaxed mb-6">
                  Our clinic features the latest femtosecond laser for bladeless LASIK procedures, 
                  providing unmatched precision and safety for vision correction surgery.
                </p>
              </div>
              
              <div className="grid sm:grid-cols-2 gap-6">
                <div className="bg-card p-6 rounded-xl border border-border">
                  <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center mb-4">
                    <span className="text-primary font-bold">99%</span>
                  </div>
                  <h4 className="font-semibold text-foreground mb-2">Precision</h4>
                  <p className="text-sm text-muted-foreground">Sub-micron accuracy for optimal results</p>
                </div>
                <div className="bg-card p-6 rounded-xl border border-border">
                  <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center mb-4">
                    <span className="text-primary font-bold">FDA</span>
                  </div>
                  <h4 className="font-semibold text-foreground mb-2">Safety</h4>
                  <p className="text-sm text-muted-foreground">FDA-approved with proven track record</p>
                </div>
              </div>

              <Link href="/technology">
                <Button className="w-full">Explore Our Technology</Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-primary/5">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <div className="inline-flex items-center bg-white rounded-full px-4 py-2 mb-6">
              <Heart className="text-primary mr-2 w-4 h-4" />
              <span className="text-primary text-sm font-medium">Patient Stories</span>
            </div>
            <h2 className="font-serif text-4xl md:text-5xl font-bold text-foreground mb-6">
              Life-Changing <span className="text-primary">Results</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Read what our patients say about their experience and transformative results.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
            {testimonials.slice(0, 3).map((testimonial) => (
              <TestimonialCard key={testimonial.id} testimonial={testimonial} />
            ))}
          </div>

          {/* Before/After Results Preview */}
          <div className="bg-card rounded-2xl p-8 border border-border">
            <h3 className="font-serif text-2xl font-semibold text-foreground text-center mb-8">
              Before & After Results
            </h3>
            <div className="grid md:grid-cols-2 gap-8 items-center">
              <div className="text-center">
                <h4 className="font-semibold text-foreground mb-4">Visual Acuity Improvements</h4>
                <img 
                  src="https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=600&h=400&fit=crop" 
                  alt="Before and after vision improvement chart" 
                  className="w-full h-64 object-cover rounded-xl"
                  data-testid="img-results-chart"
                />
              </div>
              <div>
                <div className="space-y-6">
                  <div className="flex justify-between items-center">
                    <span className="text-muted-foreground">Perfect Vision (20/20)</span>
                    <div className="w-32">
                      <Progress value={95} className="h-2" />
                    </div>
                    <span className="font-semibold text-foreground">95%</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-muted-foreground">No Glasses Needed</span>
                    <div className="w-32">
                      <Progress value={92} className="h-2" />
                    </div>
                    <span className="font-semibold text-foreground">92%</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-muted-foreground">Patient Satisfaction</span>
                    <div className="w-32">
                      <Progress value={98} className="h-2 [&>div]:bg-accent" />
                    </div>
                    <span className="font-semibold text-foreground">98%</span>
                  </div>
                </div>
                <Link href="/testimonials">
                  <Button className="w-full mt-6">View Complete Gallery</Button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Blog Preview Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-muted">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <div className="inline-flex items-center bg-white rounded-full px-4 py-2 mb-6">
              <BookOpen className="text-primary mr-2 w-4 h-4" />
              <span className="text-primary text-sm font-medium">Medical Blog</span>
            </div>
            <h2 className="font-serif text-4xl md:text-5xl font-bold text-foreground mb-6">
              Eye Health <span className="text-primary">Education</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Stay informed with the latest insights, tips, and advances in eye care.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {blogPosts.slice(0, 3).map((post) => (
              <BlogCard key={post.id} post={post} />
            ))}
          </div>

          <div className="text-center mt-12">
            <Link href="/blog">
              <Button size="lg">View All Articles</Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Appointment Form */}
      <AppointmentForm />
    </div>
  );
}
