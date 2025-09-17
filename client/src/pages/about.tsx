import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { GraduationCap, Tag, Award, Users, CheckCircle, Quote } from "lucide-react";

export default function About() {
  const achievements = [
    {
      icon: <Award className="w-8 h-8 text-accent" />,
      title: "Best Eye Doctor 2023",
      description: "Regional Excellence Award"
    },
    {
      icon: <Users className="w-8 h-8 text-primary" />,
      title: "10,000+ Patients",
      description: "Successfully Treated"
    },
    {
      icon: <Tag className="w-8 h-8 text-green-600" />,
      title: "Board Certified",
      description: "Ophthalmology Specialist"
    }
  ];

  const memberships = [
    "American Academy of Ophthalmology",
    "International Society of Refractive Surgery",
    "American Society of Cataract & Refractive Surgery",
    "European Society of Cataract & Refractive Surgeons",
    "World Ophthalmology Congress",
    "International Council of Ophthalmology"
  ];

  const specializations = [
    "Refractive Surgery (LASIK, PRK)",
    "Cataract Surgery",
    "Corneal Transplantation",
    "Glaucoma Management", 
    "Retinal Disorders",
    "Pediatric Ophthalmology",
    "Oculoplastic Surgery",
    "Diabetic Eye Disease"
  ];

  return (
    <div className="pt-24">
      {/* Hero Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-primary/10 to-accent/10">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <div className="inline-flex items-center bg-white rounded-full px-4 py-2 mb-6">
              <GraduationCap className="text-primary mr-2 w-4 h-4" />
              <span className="text-primary text-sm font-medium">About Dr. Didi</span>
            </div>
            <h1 className="font-serif text-4xl md:text-6xl font-bold text-foreground mb-6">
              Excellence in <span className="text-primary">Vision Care</span>
            </h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Dedicated to transforming lives through exceptional eye care, advanced technology, and compassionate service.
            </p>
          </div>

          <div className="grid lg:grid-cols-3 gap-8">
            {achievements.map((achievement, index) => (
              <Card key={index} className="text-center">
                <CardContent className="p-8">
                  <div className="mb-4 flex justify-center">
                    {achievement.icon}
                  </div>
                  <h3 className="font-semibold text-lg mb-2">{achievement.title}</h3>
                  <p className="text-muted-foreground">{achievement.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Biography Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-background">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <img 
                src="https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=800&h=1000&fit=crop" 
                alt="Dr. Didi professional portrait" 
                className="w-full h-auto rounded-2xl shadow-xl"
                data-testid="img-doctor-portrait"
              />
            </div>

            <div className="space-y-8">
              <div>
                <h2 className="font-serif text-3xl font-semibold text-foreground mb-6">Professional Journey</h2>
                <div className="space-y-4 text-muted-foreground">
                  <p>
                    Dr. Didi brings over 15 years of specialized experience in ophthalmology, having graduated 
                    magna cum laude from Harvard Medical School. His exceptional academic performance earned him 
                    a prestigious residency at Johns Hopkins Hospital, where he honed his surgical skills under 
                    world-renowned mentors.
                  </p>
                  <p>
                    Following his residency, Dr. Didi completed an advanced fellowship in corneal and refractive 
                    surgery at the prestigious Bascom Palmer Eye Institute. This intensive training equipped him 
                    with cutting-edge techniques in vision correction and complex anterior segment procedures.
                  </p>
                  <p>
                    Throughout his career, Dr. Didi has been at the forefront of ophthalmic innovation, 
                    participating in clinical trials for new surgical techniques and technologies. His 
                    commitment to excellence has earned him recognition as one of the region's top eye surgeons.
                  </p>
                </div>
              </div>

              <div className="bg-primary/5 p-6 rounded-xl border border-primary/10">
                <Quote className="w-8 h-8 text-primary mb-4" />
                <blockquote className="text-foreground italic text-lg mb-4">
                  "Every patient deserves personalized care that combines the latest medical advances with 
                  genuine compassion. My goal is not just to treat eye conditions, but to enhance quality 
                  of life through better vision."
                </blockquote>
                <cite className="text-muted-foreground font-medium">— Dr. Didi</cite>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Education & Training */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-muted">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="font-serif text-4xl font-bold text-foreground mb-6">
              Education & <span className="text-primary">Training</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              A foundation of excellence built through rigorous academic and clinical training.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            <Card>
              <CardContent className="p-8">
                <GraduationCap className="w-12 h-12 text-primary mb-6" />
                <h3 className="font-serif text-2xl font-semibold mb-6">Medical Education</h3>
                <div className="space-y-4">
                  <div className="border-l-4 border-primary pl-4">
                    <h4 className="font-semibold text-foreground">Doctor of Medicine (M.D.)</h4>
                    <p className="text-muted-foreground">Harvard Medical School</p>
                    <p className="text-sm text-muted-foreground">Magna Cum Laude, Phi Beta Kappa</p>
                  </div>
                  <div className="border-l-4 border-accent pl-4">
                    <h4 className="font-semibold text-foreground">Bachelor of Science</h4>
                    <p className="text-muted-foreground">Stanford University</p>
                    <p className="text-sm text-muted-foreground">Biomedical Engineering, Summa Cum Laude</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-8">
                <Tag className="w-12 h-12 text-accent mb-6" />
                <h3 className="font-serif text-2xl font-semibold mb-6">Clinical Training</h3>
                <div className="space-y-4">
                  <div className="border-l-4 border-primary pl-4">
                    <h4 className="font-semibold text-foreground">Fellowship in Corneal & Refractive Surgery</h4>
                    <p className="text-muted-foreground">Bascom Palmer Eye Institute</p>
                    <p className="text-sm text-muted-foreground">University of Miami</p>
                  </div>
                  <div className="border-l-4 border-accent pl-4">
                    <h4 className="font-semibold text-foreground">Ophthalmology Residency</h4>
                    <p className="text-muted-foreground">Johns Hopkins Hospital</p>
                    <p className="text-sm text-muted-foreground">Chief Resident, Final Year</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Specializations */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-background">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-16">
            <div>
              <h2 className="font-serif text-4xl font-bold text-foreground mb-6">
                Areas of <span className="text-primary">Expertise</span>
              </h2>
              <p className="text-xl text-muted-foreground mb-8">
                Comprehensive ophthalmological care across multiple subspecialties.
              </p>

              <div className="grid sm:grid-cols-2 gap-4">
                {specializations.map((specialization, index) => (
                  <div key={index} className="flex items-center space-x-3">
                    <CheckCircle className="w-5 h-5 text-primary flex-shrink-0" />
                    <span className="text-muted-foreground">{specialization}</span>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h2 className="font-serif text-4xl font-bold text-foreground mb-6">
                Professional <span className="text-primary">Memberships</span>
              </h2>
              <p className="text-xl text-muted-foreground mb-8">
                Active participation in leading medical organizations worldwide.
              </p>

              <div className="space-y-4">
                {memberships.map((membership, index) => (
                  <Card key={index} className="p-4 border-l-4 border-primary">
                    <div className="flex items-center space-x-3">
                      <Badge variant="secondary" className="bg-primary/10 text-primary">
                        Member
                      </Badge>
                      <span className="text-foreground font-medium">{membership}</span>
                    </div>
                  </Card>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Awards & Recognition */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-muted">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="font-serif text-4xl font-bold text-foreground mb-6">
              Awards & <span className="text-primary">Recognition</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Recognized for excellence in patient care, surgical innovation, and medical education.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <Card className="text-center">
              <CardContent className="p-8">
                <Award className="w-16 h-16 text-accent mx-auto mb-6" />
                <h3 className="font-serif text-xl font-semibold mb-4">Best Eye Doctor 2023</h3>
                <p className="text-muted-foreground">Regional Medical Excellence Award for outstanding patient care and surgical outcomes.</p>
              </CardContent>
            </Card>

            <Card className="text-center">
              <CardContent className="p-8">
                <Tag className="w-16 h-16 text-primary mx-auto mb-6" />
                <h3 className="font-serif text-xl font-semibold mb-4">Innovation in Surgery</h3>
                <p className="text-muted-foreground">Recognized for pioneering techniques in minimally invasive cataract surgery.</p>
              </CardContent>
            </Card>

            <Card className="text-center">
              <CardContent className="p-8">
                <Users className="w-16 h-16 text-green-600 mx-auto mb-6" />
                <h3 className="font-serif text-xl font-semibold mb-4">Patient Choice Award</h3>
                <p className="text-muted-foreground">Highest patient satisfaction ratings for three consecutive years.</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
    </div>
  );
}
