import { type Appointment, type InsertAppointment, type Testimonial, type InsertTestimonial, type BlogPost, type InsertBlogPost } from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  // Appointments
  createAppointment(appointment: InsertAppointment): Promise<Appointment>;
  getAppointments(): Promise<Appointment[]>;
  getAppointment(id: string): Promise<Appointment | undefined>;
  updateAppointmentStatus(id: string, status: string): Promise<Appointment | undefined>;
  
  // Testimonials
  createTestimonial(testimonial: InsertTestimonial): Promise<Testimonial>;
  getApprovedTestimonials(): Promise<Testimonial[]>;
  getAllTestimonials(): Promise<Testimonial[]>;
  
  // Blog Posts
  createBlogPost(blogPost: InsertBlogPost): Promise<BlogPost>;
  getPublishedBlogPosts(): Promise<BlogPost[]>;
  getBlogPost(id: string): Promise<BlogPost | undefined>;
}

export class MemStorage implements IStorage {
  private appointments: Map<string, Appointment>;
  private testimonials: Map<string, Testimonial>;
  private blogPosts: Map<string, BlogPost>;

  constructor() {
    this.appointments = new Map();
    this.testimonials = new Map();
    this.blogPosts = new Map();
    
    // Initialize with sample data
    this.initializeData();
  }

  private initializeData() {
    // Sample testimonials
    const sampleTestimonials: Testimonial[] = [
      {
        id: randomUUID(),
        name: "Sarah Johnson",
        service: "LASIK Surgery",
        rating: 5,
        testimonial: "Dr. Didi completely transformed my vision with LASIK. The procedure was quick, painless, and the results exceeded my expectations. I can't imagine life without clear vision now!",
        imageUrl: "https://images.unsplash.com/photo-1494790108755-2616b612b562?w=150&h=150&fit=crop&crop=face",
        isApproved: true,
        createdAt: new Date(),
      },
      {
        id: randomUUID(),
        name: "Robert Chen",
        service: "Cataract Surgery",
        rating: 5,
        testimonial: "My cataract surgery was performed with such precision and care. Dr. Didi explained everything thoroughly, and my vision is now better than it's been in years.",
        imageUrl: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face",
        isApproved: true,
        createdAt: new Date(),
      },
      {
        id: randomUUID(),
        name: "Emily Rodriguez",
        service: "Retinal Treatment",
        rating: 5,
        testimonial: "The entire team is incredibly professional and caring. My retinal treatment was successful, and I'm grateful for Dr. Didi's expertise in preserving my vision.",
        imageUrl: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face",
        isApproved: true,
        createdAt: new Date(),
      },
    ];

    sampleTestimonials.forEach(testimonial => {
      this.testimonials.set(testimonial.id, testimonial);
    });

    // Sample blog posts
    const sampleBlogPosts: BlogPost[] = [
      {
        id: randomUUID(),
        title: "10 Essential Tips for Maintaining Healthy Vision",
        excerpt: "Learn simple daily habits that can significantly protect your eyesight and prevent common eye problems.",
        content: "Maintaining healthy vision requires consistent care and attention...",
        imageUrl: "https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=600&h=400&fit=crop",
        author: "Dr. Didi",
        publishedAt: new Date("2023-12-15"),
        isPublished: true,
      },
      {
        id: randomUUID(),
        title: "The Latest Advances in LASIK Technology",
        excerpt: "Discover how new laser technologies are making vision correction safer and more precise than ever.",
        content: "LASIK technology has advanced significantly in recent years...",
        imageUrl: "https://images.unsplash.com/photo-1551601651-2a8555f1a136?w=600&h=400&fit=crop",
        author: "Dr. Didi",
        publishedAt: new Date("2023-12-10"),
        isPublished: true,
      },
      {
        id: randomUUID(),
        title: "Protecting Your Child's Vision: A Parent's Guide",
        excerpt: "Early detection and prevention strategies to ensure your child's eyes develop properly.",
        content: "Children's eye health is crucial for their overall development...",
        imageUrl: "https://images.unsplash.com/photo-1631815588090-d4bfec5b1ccb?w=600&h=400&fit=crop",
        author: "Dr. Didi",
        publishedAt: new Date("2023-12-05"),
        isPublished: true,
      },
    ];

    sampleBlogPosts.forEach(post => {
      this.blogPosts.set(post.id, post);
    });
  }

  // Appointment methods
  async createAppointment(insertAppointment: InsertAppointment): Promise<Appointment> {
    const id = randomUUID();
    const appointment: Appointment = {
      ...insertAppointment,
      id,
      status: "pending",
      createdAt: new Date(),
      notes: insertAppointment.notes || null,
    };
    this.appointments.set(id, appointment);
    return appointment;
  }

  async getAppointments(): Promise<Appointment[]> {
    return Array.from(this.appointments.values()).sort(
      (a, b) => b.createdAt.getTime() - a.createdAt.getTime()
    );
  }

  async getAppointment(id: string): Promise<Appointment | undefined> {
    return this.appointments.get(id);
  }

  async updateAppointmentStatus(id: string, status: string): Promise<Appointment | undefined> {
    const appointment = this.appointments.get(id);
    if (appointment) {
      appointment.status = status;
      this.appointments.set(id, appointment);
      return appointment;
    }
    return undefined;
  }

  // Testimonial methods
  async createTestimonial(insertTestimonial: InsertTestimonial): Promise<Testimonial> {
    const id = randomUUID();
    const testimonial: Testimonial = {
      ...insertTestimonial,
      id,
      isApproved: false,
      createdAt: new Date(),
      imageUrl: insertTestimonial.imageUrl || null,
    };
    this.testimonials.set(id, testimonial);
    return testimonial;
  }

  async getApprovedTestimonials(): Promise<Testimonial[]> {
    return Array.from(this.testimonials.values())
      .filter(t => t.isApproved)
      .sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime());
  }

  async getAllTestimonials(): Promise<Testimonial[]> {
    return Array.from(this.testimonials.values()).sort(
      (a, b) => b.createdAt.getTime() - a.createdAt.getTime()
    );
  }

  // Blog post methods
  async createBlogPost(insertBlogPost: InsertBlogPost): Promise<BlogPost> {
    const id = randomUUID();
    const blogPost: BlogPost = {
      ...insertBlogPost,
      id,
      publishedAt: new Date(),
      author: insertBlogPost.author || "Dr. Didi",
      isPublished: insertBlogPost.isPublished ?? true,
    };
    this.blogPosts.set(id, blogPost);
    return blogPost;
  }

  async getPublishedBlogPosts(): Promise<BlogPost[]> {
    return Array.from(this.blogPosts.values())
      .filter(post => post.isPublished)
      .sort((a, b) => b.publishedAt.getTime() - a.publishedAt.getTime());
  }

  async getBlogPost(id: string): Promise<BlogPost | undefined> {
    return this.blogPosts.get(id);
  }
}

export const storage = new MemStorage();
