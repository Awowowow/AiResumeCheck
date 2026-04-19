import { Sparkles, Target, Zap, Users, TrendingUp, Star } from "lucide-react";

export const FEATURES = [
  {
    icon: Sparkles,
    title: "AI-Powered Matching",
    description: "Advanced algorithms analyze your skills and match you with perfect opportunities"
  },
  {
    icon: Target,
    title: "Smart Resume Builder",
    description: "Create ATS-optimized resumes tailored to each job application automatically"
  },
  {
    icon: Zap,
    title: "Instant Recommendations",
    description: "Get real-time job suggestions based on your profile and preferences"
  },
  {
    icon: Users,
    title: "Career Insights",
    description: "Access industry trends and salary data to make informed decisions"
  },
  {
    icon: TrendingUp,
    title: "Growth Tracking",
    description: "Monitor your application progress and skill development over time"
  },
  {
    icon: Star,
    title: "Premium Support",
    description: "Get expert guidance and priority support throughout your journey"
  }
];

export const STATS = [
  { number: "50K+", label: "Jobs Matched" },
  { number: "15K+", label: "Active Users" },
  { number: "95%", label: "Success Rate" },
  { number: "200+", label: "Partner Companies" }
];

export const TESTIMONIALS = [
  {
    name: "Sarah Johnson",
    role: "Software Engineer",
    company: "Tech Corp",
    text: "CareerAI helped me land my dream job in just 2 weeks. The AI matching is incredibly accurate!",
    rating: 5
  },
  {
    name: "Michael Chen",
    role: "Product Manager",
    company: "Innovate Inc",
    text: "The resume builder saved me hours of work. Every application felt personalized and professional.",
    rating: 5
  },
  {
    name: "Emma Davis",
    role: "Data Scientist",
    company: "Analytics Pro",
    text: "I love how it tracks my growth and suggests relevant opportunities. It's like having a personal career coach.",
    rating: 5
  }
];

export const NAV_LINKS = [
  { href: "#features", label: "Features" },
  { href: "#how-it-works", label: "How It Works" },
  { href: "#testimonials", label: "Testimonials" }
];

export const FOOTER_SECTIONS = {
  product: {
    title: "Product",
    links: [
      { label: "Features", href: "#" },
      { label: "Pricing", href: "#" },
      { label: "API", href: "#" },
      { label: "Enterprise", href: "#" }
    ]
  },
  company: {
    title: "Company",
    links: [
      { label: "About Us", href: "#" },
      { label: "Careers", href: "#" },
      { label: "Blog", href: "#" },
      { label: "Contact", href: "#" }
    ]
  },
  legal: {
    title: "Legal",
    links: [
      { label: "Privacy Policy", href: "#" },
      { label: "Terms of Service", href: "#" },
      { label: "Cookie Policy", href: "#" },
      { label: "Security", href: "#" }
    ]
  }
};