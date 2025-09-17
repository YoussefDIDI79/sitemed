import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { 
  Microscope, 
  Target, 
  Shield, 
  Zap, 
  Eye, 
  Search,
  Activity,
  Cpu,
  CheckCircle
} from "lucide-react";

export default function Technology() {
  const equipment = [
    {
      name: "Femtosecond Laser",
      description: "Bladeless LASIK procedures with sub-micron precision for optimal safety and results.",
      imageUrl: "https://images.unsplash.com/photo-1551601651-2a8555f1a136?w=600&h=400&fit=crop",
      features: ["Sub-micron accuracy", "FDA approved", "Bladeless technology", "Customized treatments"],
      icon: <Zap className="w-8 h-8 text-primary" />
    },
    {
      name: "OCT Imaging System",
      description: "High-resolution retinal imaging for detailed diagnosis of macular conditions and glaucoma.",
      imageUrl: "https://images.unsplash.com/photo-1559757175-0eb30cd8c063?w=600&h=400&fit=crop",
      features: ["High resolution", "Non-invasive", "Real-time imaging", "3D visualization"],
      icon: <Eye className="w-8 h-8 text-primary" />
    },
    {
      name: "Corneal Topographer",
      description: "Detailed corneal mapping for precise surgical planning and contact lens fitting.",
      imageUrl: "https://images.unsplash.com/photo-1530497610245-94d3c16cda28?w=600&h=400&fit=crop",
      features: ["Precise mapping", "Surgical planning", "Contact lens fitting", "Keratoconus detection"],
      icon: <Target className="w-8 h-8 text-primary" />
    },
    {
      name: "Visual Field Analyzer",
      description: "Advanced perimetry for glaucoma detection and monitoring peripheral vision changes.",
      imageUrl: "https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=600&h=400&fit=crop",
      features: ["Glaucoma detection", "Progress monitoring", "Automated testing", "Threshold algorithms"],
      icon: <Search className="w-8 h-8 text-primary" />
    },
    {
      name: "Phacoemulsification System",
      description: "State-of-the-art cataract surgery platform with advanced fluidics and safety features.",
      imageUrl: "https://images.unsplash.com/photo-1584515933487-779824d29309?w=600&h=400&fit=crop",
      features: ["Micro-incision surgery", "Advanced fluidics", "Safety monitoring", "Premium IOL compatibility"],
      icon: <Activity className="w-8 h-8 text-primary" />
    },
    {
      name: "Surgical Microscope",
      description: "High-magnification surgical microscope with LED illumination for precision procedures.",
      imageUrl: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=600&h=400&fit=crop",
      features: ["High magnification", "LED illumination", "Coaxial lighting", "Digital recording"],
      icon: <Microscope className="w-8 h-8 text-primary" />
    }
  ];

  const advantages = [
    {
      icon: <Target className="w-12 h-12 text-accent" />,
      title: "Precision",
      description: "Sub-micron accuracy ensures optimal surgical outcomes"
    },
    {
      icon: <Shield className="w-12 h-12 text-primary" />,
      title: "Safety",
      description: "FDA-approved equipment with proven safety records"
    },
    {
      icon: <Cpu className="w-12 h-12 text-green-600" />,
      title: "Innovation",
      description: "Latest technological advances in ophthalmology"
    }
  ];

  const capabilities = [
    "Bladeless LASIK surgery",
    "Custom wavefront treatments", 
    "Topography-guided procedures",
    "Premium IOL calculations",
    "Advanced glaucoma monitoring",
    "High-resolution retinal imaging",
    "Corneal cross-linking",
    "Minimally invasive procedures"
  ];

  return (
    <div className="pt-24">
      {/* Hero Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-primary/10 to-accent/10">
        <div className="max-w-7xl mx-auto text-center">
          <div className="inline-flex items-center bg-white rounded-full px-4 py-2 mb-6">
            <Microscope className="text-primary mr-2 w-4 h-4" />
            <span className="text-primary text-sm font-medium">Advanced Technology</span>
          </div>
          <h1 className="font-serif text-4xl md:text-6xl font-bold text-foreground mb-6">
            State-of-the-Art <span className="text-primary">Equipment</span>
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto mb-8">
            We invest in the latest technology to provide the most accurate diagnoses and effective treatments, 
            ensuring optimal outcomes for every patient.
          </p>
          <Link href="/contact">
            <Button size="lg" data-testid="button-schedule-consultation">
              Schedule Technology Consultation
            </Button>
          </Link>
        </div>
      </section>

      {/* Technology Advantages */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-background">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="font-serif text-4xl font-bold text-foreground mb-6">
              Technology <span className="text-primary">Advantages</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Our commitment to cutting-edge technology ensures superior patient outcomes.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {advantages.map((advantage, index) => (
              <Card key={index} className="text-center">
                <CardContent className="p-8">
                  <div className="mb-6 flex justify-center">
                    {advantage.icon}
                  </div>
                  <h3 className="font-serif text-xl font-semibold mb-4">{advantage.title}</h3>
                  <p className="text-muted-foreground">{advantage.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Technology */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-muted">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-16 items-center mb-20">
            <div>
              <img 
                src="https://images.unsplash.com/photo-1551601651-2a8555f1a136?w=800&h=600&fit=crop" 
                alt="Advanced LASIK laser equipment" 
                className="w-full h-auto rounded-2xl shadow-xl"
                data-testid="img-featured-technology"
              />
            </div>
            <div className="space-y-8">
              <div>
                <h2 className="font-serif text-4xl font-semibold text-foreground mb-4">
                  Femtosecond Laser Technology
                </h2>
                <p className="text-xl text-muted-foreground leading-relaxed mb-6">
                  Our clinic features the latest femtosecond laser for bladeless LASIK procedures, 
                  providing unmatched precision and safety for vision correction surgery.
                </p>
              </div>
              
              <div className="grid sm:grid-cols-2 gap-6">
                <div className="bg-card p-6 rounded-xl border border-border">
                  <Target className="text-primary text-2xl mb-3" />
                  <h4 className="font-semibold text-foreground mb-2">Precision</h4>
                  <p className="text-sm text-muted-foreground">Sub-micron accuracy for optimal results</p>
                </div>
                <div className="bg-card p-6 rounded-xl border border-border">
                  <Shield className="text-primary text-2xl mb-3" />
                  <h4 className="font-semibold text-foreground mb-2">Safety</h4>
                  <p className="text-sm text-muted-foreground">FDA-approved with proven track record</p>
                </div>
              </div>

              <div className="bg-primary/5 p-6 rounded-xl">
                <h4 className="font-semibold text-foreground mb-4">Key Benefits</h4>
                <div className="grid sm:grid-cols-2 gap-3">
                  {["Bladeless procedure", "Faster healing", "Custom treatments", "Enhanced safety"].map((benefit, index) => (
                    <div key={index} className="flex items-center space-x-2">
                      <CheckCircle className="w-4 h-4 text-primary" />
                      <span className="text-sm text-muted-foreground">{benefit}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Equipment Showcase */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-background">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="font-serif text-4xl font-bold text-foreground mb-6">
              Our Advanced <span className="text-primary">Equipment</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Comprehensive diagnostic and treatment capabilities with the latest medical technology.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {equipment.map((item, index) => (
              <Card key={index} className="group hover:shadow-xl transition-all duration-300">
                <CardContent className="p-0">
                  <div className="relative overflow-hidden rounded-t-lg">
                    <img 
                      src={item.imageUrl} 
                      alt={item.name} 
                      className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                      data-testid={`img-equipment-${item.name.toLowerCase().replace(/\s+/g, '-')}`}
                    />
                    <div className="absolute top-4 right-4 bg-white p-2 rounded-lg">
                      {item.icon}
                    </div>
                  </div>
                  <div className="p-6">
                    <h3 className="font-serif text-xl font-semibold text-foreground mb-3">{item.name}</h3>
                    <p className="text-muted-foreground mb-4">{item.description}</p>
                    <div className="space-y-2">
                      {item.features.map((feature, featureIndex) => (
                        <div key={featureIndex} className="flex items-center space-x-2">
                          <CheckCircle className="w-4 h-4 text-primary flex-shrink-0" />
                          <span className="text-sm text-muted-foreground">{feature}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Capabilities Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-muted">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="font-serif text-4xl font-bold text-foreground mb-6">
                Advanced <span className="text-primary">Capabilities</span>
              </h2>
              <p className="text-xl text-muted-foreground mb-8">
                Our state-of-the-art equipment enables us to perform the most advanced procedures 
                with exceptional precision and safety.
              </p>

              <div className="grid sm:grid-cols-2 gap-4">
                {capabilities.map((capability, index) => (
                  <div key={index} className="flex items-center space-x-3">
                    <CheckCircle className="w-5 h-5 text-primary flex-shrink-0" />
                    <span className="text-muted-foreground">{capability}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="space-y-6">
              <Card className="p-6 border-l-4 border-primary">
                <div className="flex items-center space-x-4 mb-4">
                  <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center">
                    <Activity className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground">Real-Time Monitoring</h3>
                    <p className="text-sm text-muted-foreground">Continuous monitoring during procedures</p>
                  </div>
                </div>
              </Card>

              <Card className="p-6 border-l-4 border-accent">
                <div className="flex items-center space-x-4 mb-4">
                  <div className="w-12 h-12 bg-accent/10 rounded-xl flex items-center justify-center">
                    <Cpu className="w-6 h-6 text-accent" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground">AI-Assisted Diagnosis</h3>
                    <p className="text-sm text-muted-foreground">Enhanced accuracy with artificial intelligence</p>
                  </div>
                </div>
              </Card>

              <Card className="p-6 border-l-4 border-green-600">
                <div className="flex items-center space-x-4 mb-4">
                  <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center">
                    <Shield className="w-6 h-6 text-green-600" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground">Safety Systems</h3>
                    <p className="text-sm text-muted-foreground">Multi-layered safety protocols</p>
                  </div>
                </div>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-primary/5">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="font-serif text-4xl font-bold text-foreground mb-6">
            Experience the Latest in <span className="text-primary">Eye Care Technology</span>
          </h2>
          <p className="text-xl text-muted-foreground mb-8">
            Schedule a consultation to learn how our advanced technology can benefit your vision care.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/contact">
              <Button size="lg" data-testid="button-book-consultation">
                Book Technology Tour
              </Button>
            </Link>
            <Link href="/services">
              <Button variant="outline" size="lg">
                View Our Services
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
