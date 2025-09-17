import ServiceCard from "@/components/service-card";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { 
  Zap, 
  Eye, 
  Search, 
  ClipboardCheck, 
  Droplet, 
  Heart,
  Stethoscope,
  CheckCircle,
  Star,
  Clock,
  Shield
} from "lucide-react";

export default function Services() {
  const services = [
    {
      title: "LASIK Surgery",
      description: "Advanced laser vision correction with the latest femtosecond laser technology for precise, safe results. Correct nearsightedness, farsightedness, and astigmatism.",
      imageUrl: "https://images.unsplash.com/photo-1551601651-2a8555f1a136?w=600&h=400&fit=crop",
      icon: <Zap className="text-primary text-xl" />
    },
    {
      title: "Cataract Surgery",
      description: "State-of-the-art cataract removal with premium IOL options for optimal visual outcomes. Restore clear vision with minimally invasive techniques.",
      imageUrl: "https://images.unsplash.com/photo-1530026405186-ed1f139313f8?w=600&h=400&fit=crop",
      icon: <Eye className="text-primary text-xl" />
    },
    {
      title: "Retinal Care",
      description: "Comprehensive retinal diagnostics and treatment for macular degeneration, diabetic retinopathy, and retinal detachment using advanced imaging.",
      imageUrl: "https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=600&h=400&fit=crop",
      icon: <Search className="text-primary text-xl" />
    },
    {
      title: "Comprehensive Eye Exams",
      description: "Thorough eye health evaluations using advanced diagnostic equipment for early detection of eye diseases and vision problems.",
      imageUrl: "https://images.unsplash.com/photo-1551601651-2a8555f1a136?w=600&h=400&fit=crop",
      icon: <ClipboardCheck className="text-primary text-xl" />
    },
    {
      title: "Glaucoma Treatment",
      description: "Advanced glaucoma management with cutting-edge treatments including laser therapy, medications, and surgical interventions to preserve vision.",
      imageUrl: "https://images.unsplash.com/photo-1584515933487-779824d29309?w=600&h=400&fit=crop",
      icon: <Droplet className="text-primary text-xl" />
    },
    {
      title: "Pediatric Eye Care",
      description: "Specialized eye care for children with gentle, age-appropriate examination techniques. Early detection and treatment of childhood vision problems.",
      imageUrl: "https://images.unsplash.com/photo-1631815588090-d4bfec5b1ccb?w=600&h=400&fit=crop",
      icon: <Heart className="text-primary text-xl" />
    },
  ];

  const benefits = [
    {
      icon: <Star className="w-8 h-8 text-accent" />,
      title: "Award-Winning Care",
      description: "Recognized excellence in ophthalmology with multiple patient choice awards."
    },
    {
      icon: <Shield className="w-8 h-8 text-primary" />,
      title: "Advanced Technology",
      description: "State-of-the-art equipment and the latest surgical techniques for optimal outcomes."
    },
    {
      icon: <Clock className="w-8 h-8 text-green-600" />,
      title: "Efficient Service",
      description: "Streamlined appointments and minimal wait times for your convenience."
    }
  ];

  const procedures = [
    {
      name: "PRK (Photorefractive Keratectomy)",
      description: "Surface laser vision correction for patients not suitable for LASIK.",
      duration: "15-20 minutes",
      recovery: "1-2 weeks"
    },
    {
      name: "ICL (Implantable Contact Lens)",
      description: "Reversible vision correction for high myopia and thin corneas.",
      duration: "20-30 minutes",
      recovery: "2-3 days"
    },
    {
      name: "Pterygium Surgery",
      description: "Removal of pterygium growth with conjunctival grafting.",
      duration: "30-45 minutes", 
      recovery: "1-2 weeks"
    },
    {
      name: "Diabetic Retinopathy Treatment",
      description: "Laser therapy and anti-VEGF injections for diabetic eye disease.",
      duration: "30-60 minutes",
      recovery: "Same day"
    }
  ];

  return (
    <div className="pt-24">
      {/* Hero Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-primary/10 to-accent/10">
        <div className="max-w-7xl mx-auto text-center">
          <div className="inline-flex items-center bg-white rounded-full px-4 py-2 mb-6">
            <Stethoscope className="text-primary mr-2 w-4 h-4" />
            <span className="text-primary text-sm font-medium">Our Services</span>
          </div>
          <h1 className="font-serif text-4xl md:text-6xl font-bold text-foreground mb-6">
            Comprehensive <span className="text-primary">Eye Care</span>
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto mb-8">
            From routine eye exams to complex surgical procedures, we provide complete ophthalmological care 
            using the latest technology and techniques.
          </p>
          <Link href="/contact">
            <Button size="lg" data-testid="button-schedule-consultation">
              Schedule Consultation
            </Button>
          </Link>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-background">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="font-serif text-4xl font-bold text-foreground mb-6">
              Why Choose <span className="text-primary">Our Care</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Experience the difference that expertise, technology, and compassionate care can make.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {benefits.map((benefit, index) => (
              <Card key={index} className="text-center">
                <CardContent className="p-8">
                  <div className="mb-6 flex justify-center">
                    {benefit.icon}
                  </div>
                  <h3 className="font-serif text-xl font-semibold mb-4">{benefit.title}</h3>
                  <p className="text-muted-foreground">{benefit.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Main Services */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-muted">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="font-serif text-4xl font-bold text-foreground mb-6">
              Our <span className="text-primary">Specialized Services</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Expert treatment across all areas of eye health and vision care.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <ServiceCard key={index} {...service} />
            ))}
          </div>
        </div>
      </section>

      {/* Additional Procedures */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-background">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="font-serif text-4xl font-bold text-foreground mb-6">
              Additional <span className="text-primary">Procedures</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Specialized treatments for complex eye conditions and vision correction needs.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {procedures.map((procedure, index) => (
              <Card key={index} className="p-6 border-l-4 border-primary">
                <div className="flex justify-between items-start mb-4">
                  <h3 className="font-serif text-xl font-semibold text-foreground">{procedure.name}</h3>
                  <CheckCircle className="w-6 h-6 text-primary flex-shrink-0" />
                </div>
                <p className="text-muted-foreground mb-4">{procedure.description}</p>
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <span className="font-medium text-foreground">Duration: </span>
                    <span className="text-muted-foreground">{procedure.duration}</span>
                  </div>
                  <div>
                    <span className="font-medium text-foreground">Recovery: </span>
                    <span className="text-muted-foreground">{procedure.recovery}</span>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-muted">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="font-serif text-4xl font-bold text-foreground mb-6">
              Our Treatment <span className="text-primary">Process</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              A systematic approach to ensure the best possible outcomes for every patient.
            </p>
          </div>

          <div className="grid md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-6">
                <span className="text-white font-bold text-xl">1</span>
              </div>
              <h3 className="font-semibold text-lg mb-4">Consultation</h3>
              <p className="text-muted-foreground">Comprehensive evaluation and discussion of treatment options.</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-6">
                <span className="text-white font-bold text-xl">2</span>
              </div>
              <h3 className="font-semibold text-lg mb-4">Diagnostics</h3>
              <p className="text-muted-foreground">Advanced testing and imaging to plan your treatment.</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-6">
                <span className="text-white font-bold text-xl">3</span>
              </div>
              <h3 className="font-semibold text-lg mb-4">Treatment</h3>
              <p className="text-muted-foreground">Precision treatment using state-of-the-art technology.</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-6">
                <span className="text-white font-bold text-xl">4</span>
              </div>
              <h3 className="font-semibold text-lg mb-4">Follow-up</h3>
              <p className="text-muted-foreground">Ongoing care to ensure optimal healing and results.</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-primary/5">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="font-serif text-4xl font-bold text-foreground mb-6">
            Ready to Improve Your <span className="text-primary">Vision?</span>
          </h2>
          <p className="text-xl text-muted-foreground mb-8">
            Schedule a consultation to discover which treatment option is right for you.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/contact">
              <Button size="lg" data-testid="button-book-consultation">
                Book Consultation
              </Button>
            </Link>
            <Link href="/technology">
              <Button variant="outline" size="lg">
                Learn About Our Technology
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
