import { Link } from "wouter";
import { Eye, Facebook, Instagram, Linkedin, Youtube } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-foreground text-white py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-4 gap-8 mb-12">
          <div>
            <div className="flex items-center space-x-3 mb-6">
              <div className="w-12 h-12 bg-primary rounded-xl flex items-center justify-center">
                <Eye className="text-white text-xl" />
              </div>
              <div>
                <h3 className="font-serif font-bold text-xl">Dr. Didi</h3>
                <p className="text-white/70 text-sm">Eye Care Specialist</p>
              </div>
            </div>
            <p className="text-white/70 mb-6">
              Leading ophthalmologist providing world-class eye care with advanced technology and personalized treatment.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="w-10 h-10 bg-white/10 hover:bg-primary rounded-lg flex items-center justify-center transition-colors" data-testid="link-facebook">
                <Facebook className="w-4 h-4" />
              </a>
              <a href="#" className="w-10 h-10 bg-white/10 hover:bg-primary rounded-lg flex items-center justify-center transition-colors" data-testid="link-instagram">
                <Instagram className="w-4 h-4" />
              </a>
              <a href="#" className="w-10 h-10 bg-white/10 hover:bg-primary rounded-lg flex items-center justify-center transition-colors" data-testid="link-linkedin">
                <Linkedin className="w-4 h-4" />
              </a>
              <a href="#" className="w-10 h-10 bg-white/10 hover:bg-primary rounded-lg flex items-center justify-center transition-colors" data-testid="link-youtube">
                <Youtube className="w-4 h-4" />
              </a>
            </div>
          </div>

          <div>
            <h4 className="font-semibold text-lg mb-6">Services</h4>
            <ul className="space-y-3 text-white/70">
              <li><Link href="/services"><span className="hover:text-white transition-colors cursor-pointer">Comprehensive Eye Exams</span></Link></li>
              <li><Link href="/services"><span className="hover:text-white transition-colors cursor-pointer">LASIK Surgery</span></Link></li>
              <li><Link href="/services"><span className="hover:text-white transition-colors cursor-pointer">Cataract Surgery</span></Link></li>
              <li><Link href="/services"><span className="hover:text-white transition-colors cursor-pointer">Retinal Treatment</span></Link></li>
              <li><Link href="/services"><span className="hover:text-white transition-colors cursor-pointer">Glaucoma Management</span></Link></li>
              <li><Link href="/services"><span className="hover:text-white transition-colors cursor-pointer">Pediatric Care</span></Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-lg mb-6">Quick Links</h4>
            <ul className="space-y-3 text-white/70">
              <li><Link href="/about"><span className="hover:text-white transition-colors cursor-pointer">About Dr. Didi</span></Link></li>
              <li><Link href="/technology"><span className="hover:text-white transition-colors cursor-pointer">Technology</span></Link></li>
              <li><Link href="/testimonials"><span className="hover:text-white transition-colors cursor-pointer">Patient Reviews</span></Link></li>
              <li><a href="#" className="hover:text-white transition-colors">Insurance</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Patient Forms</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Privacy Policy</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-lg mb-6">Contact Info</h4>
            <div className="space-y-4 text-white/70">
              <div className="flex items-center space-x-3">
                <i className="fas fa-phone"></i>
                <span>+1 (555) 123-4567</span>
              </div>
              <div className="flex items-center space-x-3">
                <i className="fas fa-envelope"></i>
                <span>info@drdidieye.com</span>
              </div>
              <div className="flex items-start space-x-3">
                <i className="fas fa-map-marker-alt mt-1"></i>
                <span>1234 Medical Center Drive<br />Suite 567, Downtown</span>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-white/20 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-white/70 text-sm">
              © 2023 Dr. Didi Eye Care. All rights reserved.
            </p>
            <div className="flex space-x-6 mt-4 md:mt-0">
              <a href="#" className="text-white/70 hover:text-white text-sm transition-colors">Terms of Service</a>
              <a href="#" className="text-white/70 hover:text-white text-sm transition-colors">Privacy Policy</a>
              <a href="#" className="text-white/70 hover:text-white text-sm transition-colors">HIPAA Notice</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
