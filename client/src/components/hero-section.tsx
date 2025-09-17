import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { Star, Trophy, Users, Play } from "lucide-react";

export default function HeroSection() {
  const [stats, setStats] = useState({
    experience: 0,
    surgeries: 0,
    satisfaction: 0,
    patients: 0,
  });

  useEffect(() => {
    // Animate counters
    const targets = {
      experience: 15,
      surgeries: 5000,
      satisfaction: 98,
      patients: 10000,
    };

    const duration = 2000;
    const steps = 100;
    const stepTime = duration / steps;

    const intervals: NodeJS.Timeout[] = [];

    Object.entries(targets).forEach(([key, target]) => {
      const increment = target / steps;
      let current = 0;

      const interval = setInterval(() => {
        current += increment;
        if (current >= target) {
          current = target;
          clearInterval(interval);
        }
        setStats(prev => ({ ...prev, [key]: Math.floor(current) }));
      }, stepTime);

      intervals.push(interval);
    });

    return () => intervals.forEach(clearInterval);
  }, []);

  return (
    <section className="hero-gradient pt-24 pb-16 px-4 sm:px-6 lg:px-8 min-h-screen flex items-center">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="text-center lg:text-left animate-fade-in">
            <div className="inline-flex items-center bg-white/20 backdrop-blur-sm rounded-full px-4 py-2 mb-6">
              <Star className="text-accent mr-2 w-4 h-4" />
              <span className="text-primary-foreground text-sm font-medium">Award-Winning Eye Specialist</span>
            </div>
            
            <h1 className="font-serif text-4xl md:text-6xl lg:text-7xl font-bold text-primary-foreground mb-6 leading-tight">
              Clear Vision,<br />
              <span className="text-accent">Bright Future</span>
            </h1>
            
            <p className="text-xl text-primary-foreground/90 mb-8 leading-relaxed max-w-xl">
              Experience world-class ophthalmology with Dr. Didi. Advanced technology, personalized care, and proven results for all your eye health needs.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 mb-12">
              <Link href="/contact">
                <Button 
                  className="bg-accent hover:bg-accent/90 text-accent-foreground px-8 py-4 rounded-lg font-semibold text-lg transform hover:scale-105 transition-all duration-300"
                  data-testid="button-schedule-consultation"
                >
                  Schedule Consultation
                </Button>
              </Link>
              <Button 
                variant="outline"
                className="border-2 border-white text-white hover:bg-white hover:text-primary px-8 py-4 rounded-lg font-semibold text-lg transition-all duration-300"
                data-testid="button-watch-video"
              >
                <Play className="mr-2 w-4 h-4" />
                Watch Video
              </Button>
            </div>
            
            {/* Statistics */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 pt-8 border-t border-white/20">
              <div className="text-center">
                <div className="text-3xl font-bold text-accent mb-2" data-testid="stat-experience">
                  {stats.experience}+
                </div>
                <div className="text-primary-foreground/80 text-sm">Years Experience</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-accent mb-2" data-testid="stat-surgeries">
                  {stats.surgeries.toLocaleString()}+
                </div>
                <div className="text-primary-foreground/80 text-sm">Successful Surgeries</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-accent mb-2" data-testid="stat-satisfaction">
                  {stats.satisfaction}%
                </div>
                <div className="text-primary-foreground/80 text-sm">Patient Satisfaction</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-accent mb-2" data-testid="stat-patients">
                  {stats.patients.toLocaleString()}+
                </div>
                <div className="text-primary-foreground/80 text-sm">Happy Patients</div>
              </div>
            </div>
          </div>
          
          <div className="relative animate-float">
            <img 
              src="https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=900" 
              alt="Dr. Didi - Premier Eye Care Specialist" 
              className="w-full h-auto rounded-3xl shadow-2xl"
              data-testid="img-doctor-hero"
            />
            
            {/* Floating achievement badge */}
            <div className="absolute -top-4 -right-4 bg-white p-4 rounded-2xl shadow-lg">
              <div className="text-center">
                <Trophy className="text-accent text-2xl mb-2 mx-auto" />
                <div className="font-bold text-sm text-foreground">Best Eye Doctor</div>
                <div className="text-xs text-muted-foreground">2023 Award</div>
              </div>
            </div>
            
            {/* Floating patient count */}
            <div className="absolute -bottom-4 -left-4 bg-white p-4 rounded-2xl shadow-lg">
              <div className="flex items-center space-x-3">
                <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center">
                  <Users className="text-white" />
                </div>
                <div>
                  <div className="font-bold text-foreground" data-testid="text-happy-patients">
                    {stats.patients.toLocaleString()}+
                  </div>
                  <div className="text-xs text-muted-foreground">Happy Patients</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
