import AppointmentForm from "@/components/appointment-form";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { MapPin, Phone, Mail, Clock, Facebook, Instagram, Linkedin, Youtube } from "lucide-react";

export default function Contact() {
  const contactInfo = [
    {
      icon: <Phone className="text-primary" />,
      title: "Phone",
      details: [
        "Main: +1 (555) 123-4567",
        "Emergency: +1 (555) 123-4568"
      ]
    },
    {
      icon: <Mail className="text-primary" />,
      title: "Email",
      details: [
        "info@drdidieye.com",
        "appointments@drdidieye.com"
      ]
    },
    {
      icon: <MapPin className="text-primary" />,
      title: "Address",
      details: [
        "1234 Medical Center Drive",
        "Suite 567, Downtown",
        "City, State 12345"
      ]
    },
    {
      icon: <Clock className="text-primary" />,
      title: "Office Hours",
      details: [
        "Monday - Friday: 8:00 AM - 6:00 PM",
        "Saturday: 9:00 AM - 3:00 PM",
        "Sunday: Emergency Only"
      ]
    }
  ];

  const directions = [
    {
      method: "By Car",
      description: "Convenient parking available in the medical center garage. Validated parking for patients.",
      icon: "🚗"
    },
    {
      method: "Public Transit", 
      description: "Metro Blue Line to Medical Center Station, 2-minute walk to our building.",
      icon: "🚇"
    },
    {
      method: "Rideshare",
      description: "Drop-off zone located at the main entrance of the medical center.",
      icon: "🚕"
    }
  ];

  const socialLinks = [
    { icon: <Facebook className="w-5 h-5" />, url: "#", label: "Facebook" },
    { icon: <Instagram className="w-5 h-5" />, url: "#", label: "Instagram" },
    { icon: <Linkedin className="w-5 h-5" />, url: "#", label: "LinkedIn" },
    { icon: <Youtube className="w-5 h-5" />, url: "#", label: "YouTube" }
  ];

  return (
    <div className="pt-24">
      {/* Hero Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-primary/10 to-accent/10">
        <div className="max-w-7xl mx-auto text-center">
          <div className="inline-flex items-center bg-white rounded-full px-4 py-2 mb-6">
            <MapPin className="text-primary mr-2 w-4 h-4" />
            <span className="text-primary text-sm font-medium">Contact Us</span>
          </div>
          <h1 className="font-serif text-4xl md:text-6xl font-bold text-foreground mb-6">
            Visit Our <span className="text-primary">Clinic</span>
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto mb-8">
            Located in the heart of the medical district with easy access and ample parking. 
            We're here to provide exceptional eye care in a comfortable, modern setting.
          </p>
          <Button size="lg" data-testid="button-call-now">
            <Phone className="mr-2 w-4 h-4" />
            Call Now: (555) 123-4567
          </Button>
        </div>
      </section>

      {/* Contact Information */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-background">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-16">
            <div className="space-y-8">
              <div>
                <h2 className="font-serif text-4xl font-bold text-foreground mb-6">
                  Get in <span className="text-primary">Touch</span>
                </h2>
                <p className="text-xl text-muted-foreground">
                  We're here to answer your questions and help you achieve optimal eye health. 
                  Contact us today to schedule your consultation.
                </p>
              </div>

              <div className="grid sm:grid-cols-2 gap-6">
                {contactInfo.map((info, index) => (
                  <Card key={index}>
                    <CardContent className="p-6">
                      <div className="flex items-start space-x-4">
                        <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center flex-shrink-0">
                          {info.icon}
                        </div>
                        <div>
                          <h3 className="font-semibold text-foreground mb-2">{info.title}</h3>
                          {info.details.map((detail, detailIndex) => (
                            <p key={detailIndex} className="text-muted-foreground text-sm">
                              {detail}
                            </p>
                          ))}
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>

              <Card>
                <CardContent className="p-6">
                  <h3 className="font-semibold text-foreground mb-4">Follow Us</h3>
                  <div className="flex space-x-4">
                    {socialLinks.map((social, index) => (
                      <a 
                        key={index}
                        href={social.url} 
                        className="w-12 h-12 bg-primary hover:bg-primary/90 rounded-xl flex items-center justify-center text-white transition-colors"
                        aria-label={social.label}
                        data-testid={`link-social-${social.label.toLowerCase()}`}
                      >
                        {social.icon}
                      </a>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Map Placeholder */}
            <div>
              <Card className="h-full min-h-[600px]">
                <CardContent className="p-4 h-full">
                  <div className="w-full h-full bg-muted rounded-xl flex items-center justify-center relative overflow-hidden">
                    <div className="text-center">
                      <MapPin className="w-16 h-16 text-primary mx-auto mb-4" />
                      <h3 className="font-semibold text-foreground mb-2">Interactive Map</h3>
                      <p className="text-muted-foreground mb-6">
                        1234 Medical Center Drive<br />
                        Suite 567, Downtown
                      </p>
                      <Button 
                        onClick={() => window.open('https://maps.google.com', '_blank')}
                        data-testid="button-open-maps"
                      >
                        Open in Maps
                      </Button>
                    </div>
                    
                    {/* Decorative elements */}
                    <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent"></div>
                    <div className="absolute top-4 right-4 w-24 h-24 bg-primary/10 rounded-full"></div>
                    <div className="absolute bottom-4 left-4 w-16 h-16 bg-accent/10 rounded-full"></div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Getting Here */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-muted">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="font-serif text-4xl font-bold text-foreground mb-6">
              Getting <span className="text-primary">Here</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Multiple convenient transportation options to reach our clinic.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {directions.map((direction, index) => (
              <Card key={index} className="text-center">
                <CardContent className="p-8">
                  <div className="text-4xl mb-4">{direction.icon}</div>
                  <h3 className="font-serif text-xl font-semibold mb-4">{direction.method}</h3>
                  <p className="text-muted-foreground">{direction.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="mt-16 bg-primary/5 rounded-2xl p-8 text-center">
            <h3 className="font-serif text-2xl font-semibold text-foreground mb-4">
              Need Help Finding Us?
            </h3>
            <p className="text-muted-foreground mb-6">
              Our friendly staff is available to provide directions and answer any questions about your visit.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button data-testid="button-call-directions">
                <Phone className="mr-2 w-4 h-4" />
                Call for Directions
              </Button>
              <Button variant="outline" data-testid="button-virtual-tour">
                Take Virtual Tour
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Appointment Form */}
      <AppointmentForm />

      {/* Emergency Contact */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-destructive/5">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="font-serif text-4xl font-bold text-foreground mb-6">
            Emergency Eye Care
          </h2>
          <p className="text-xl text-muted-foreground mb-8">
            If you're experiencing a vision emergency, don't wait. Contact us immediately for urgent care.
          </p>
          <Card className="bg-destructive text-destructive-foreground max-w-md mx-auto">
            <CardContent className="p-6">
              <h3 className="font-bold text-lg mb-2">24/7 Emergency Line</h3>
              <p className="text-2xl font-bold mb-4">+1 (555) 123-4568</p>
              <p className="text-sm opacity-90">
                For severe eye injuries, sudden vision loss, or eye pain
              </p>
            </CardContent>
          </Card>
        </div>
      </section>
    </div>
  );
}
