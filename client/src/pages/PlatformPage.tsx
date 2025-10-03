import { useState } from "react";
import { useRoute } from "wouter";
import { Card } from "@/components/ui/card";
import InquiryForm from "@/components/InquiryForm";
import { type InsertInquiry } from "@shared/schema";
import { 
  SiFacebook, 
  SiInstagram, 
  SiGoogle, 
  SiLinkedin, 
  SiYoutube, 
  SiTiktok, 
  SiReddit, 
  SiSnapchat 
} from "react-icons/si";
import { CheckCircle, Target, TrendingUp, Users } from "lucide-react";

interface PlatformConfig {
  name: string;
  icon: React.ReactNode;
  color: string;
  stats: string;
  benefits: Array<{ icon: React.ReactNode; title: string; description: string }>;
}

const platformConfigs: Record<string, PlatformConfig> = {
  "facebook-ads": {
    name: "Facebook Ads",
    icon: <SiFacebook className="text-[#1877F2]" />,
    color: "#1877F2",
    stats: "2.9B+ Active Users",
    benefits: [
      { icon: <Target />, title: "Precise Targeting", description: "Reach your exact audience with detailed demographic and interest targeting" },
      { icon: <TrendingUp />, title: "High ROI", description: "Average ROI of 4:1 for e-commerce and lead generation campaigns" },
      { icon: <Users />, title: "Massive Reach", description: "Access to the world's largest social media platform" }
    ]
  },
  "instagram-ads": {
    name: "Instagram Ads",
    icon: <SiInstagram className="text-[#E4405F]" />,
    color: "#E4405F",
    stats: "2B+ Active Users",
    benefits: [
      { icon: <Target />, title: "Visual Storytelling", description: "Engage audiences with stunning visual content that converts" },
      { icon: <TrendingUp />, title: "Shopping Integration", description: "Direct product tagging and seamless checkout experiences" },
      { icon: <Users />, title: "Young Demographics", description: "Perfect for reaching millennials and Gen Z consumers" }
    ]
  },
  "google-ads": {
    name: "Google Ads",
    icon: <SiGoogle className="text-[#4285F4]" />,
    color: "#4285F4",
    stats: "8.5B+ Daily Searches",
    benefits: [
      { icon: <Target />, title: "High Intent Traffic", description: "Capture users actively searching for your products or services" },
      { icon: <TrendingUp />, title: "Measurable Results", description: "Track every click, conversion, and dollar spent with precision" },
      { icon: <Users />, title: "Global Reach", description: "Dominate search results in 190+ countries" }
    ]
  },
  "linkedin-ads": {
    name: "LinkedIn Ads",
    icon: <SiLinkedin className="text-[#0A66C2]" />,
    color: "#0A66C2",
    stats: "900M+ Professionals",
    benefits: [
      { icon: <Target />, title: "B2B Targeting", description: "Reach decision-makers by job title, company, and industry" },
      { icon: <TrendingUp />, title: "Lead Generation", description: "Native lead forms with pre-filled professional information" },
      { icon: <Users />, title: "Professional Network", description: "Connect with the world's largest professional community" }
    ]
  },
  "youtube-ads": {
    name: "YouTube Ads",
    icon: <SiYoutube className="text-[#FF0000]" />,
    color: "#FF0000",
    stats: "2B+ Active Users",
    benefits: [
      { icon: <Target />, title: "Video Engagement", description: "Tell your story with compelling video content" },
      { icon: <TrendingUp />, title: "Search Engine", description: "Second-largest search engine with massive discovery potential" },
      { icon: <Users />, title: "Long Watch Time", description: "Users spend an average of 40+ minutes per session" }
    ]
  },
  "tiktok-ads": {
    name: "TikTok Ads",
    icon: <SiTiktok />,
    color: "#000000",
    stats: "1B+ Active Users",
    benefits: [
      { icon: <Target />, title: "Viral Potential", description: "Short-form content that spreads organically" },
      { icon: <TrendingUp />, title: "Young Audience", description: "Majority of users are between 18-34 years old" },
      { icon: <Users />, title: "High Engagement", description: "90% of users access the app multiple times per day" }
    ]
  },
  "reddit-ads": {
    name: "Reddit Ads",
    icon: <SiReddit className="text-[#FF4500]" />,
    color: "#FF4500",
    stats: "430M+ Active Users",
    benefits: [
      { icon: <Target />, title: "Community Targeting", description: "Reach passionate niche communities and subreddits" },
      { icon: <TrendingUp />, title: "Authentic Engagement", description: "Users value genuine conversation and quality content" },
      { icon: <Users />, title: "Influence Purchase", description: "70% of users trust Reddit for product recommendations" }
    ]
  },
  "snapchat-ads": {
    name: "Snapchat Ads",
    icon: <SiSnapchat className="text-[#FFFC00]" />,
    color: "#FFFC00",
    stats: "750M+ Active Users",
    benefits: [
      { icon: <Target />, title: "AR Experiences", description: "Immersive augmented reality advertising" },
      { icon: <TrendingUp />, title: "Gen Z Focus", description: "Reach the youngest and most active consumer demographic" },
      { icon: <Users />, title: "Full-Screen Impact", description: "Vertical video ads with maximum attention" }
    ]
  }
};

export default function PlatformPage() {
  const [, params] = useRoute("/:platform");
  const [submitted, setSubmitted] = useState(false);
  const platform = params?.platform || "";
  
  const config = platformConfigs[platform];

  if (!config) {
    return <div>Platform not found</div>;
  }

  const handleSubmit = (data: InsertInquiry) => {
    console.log("Inquiry submitted:", data);
    setSubmitted(true);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  if (submitted) {
    return (
      <div className="min-h-screen pt-16 flex items-center justify-center px-6 bg-gradient-to-br from-card to-background">
        <Card className="max-w-2xl w-full p-12 text-center">
          <div className="mb-6">
            <CheckCircle className="h-20 w-20 text-chart-3 mx-auto mb-4" />
            <h1 className="text-4xl font-bold text-card-foreground mb-4" data-testid="text-thankyou-heading">
              Thank You for Your Interest in {config.name}!
            </h1>
            <p className="text-lg text-muted-foreground mb-8">
              Your inquiry has been received. Our {config.name} specialists will review your information and get back to you within 24 hours with a customized strategy.
            </p>
          </div>

          <div className="space-y-4 mb-8 text-left">
            <div className="flex items-start gap-3">
              <CheckCircle className="h-5 w-5 text-chart-3 flex-shrink-0 mt-0.5" />
              <div>
                <div className="font-semibold text-card-foreground">Expert Review</div>
                <div className="text-sm text-muted-foreground">Our team is analyzing your business needs</div>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <CheckCircle className="h-5 w-5 text-chart-3 flex-shrink-0 mt-0.5" />
              <div>
                <div className="font-semibold text-card-foreground">Custom Strategy</div>
                <div className="text-sm text-muted-foreground">We'll prepare a tailored campaign plan</div>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <CheckCircle className="h-5 w-5 text-chart-3 flex-shrink-0 mt-0.5" />
              <div>
                <div className="font-semibold text-card-foreground">Quick Response</div>
                <div className="text-sm text-muted-foreground">Expect our detailed proposal within 24 hours</div>
              </div>
            </div>
          </div>

          <div className="text-sm text-muted-foreground">
            Meanwhile, feel free to explore our other advertising platforms
          </div>
        </Card>
      </div>
    );
  }

  return (
    <div className="pt-16">
      <section 
        className="relative py-24 px-6 text-white overflow-hidden"
        style={{
          background: `linear-gradient(135deg, ${config.color} 0%, hsl(var(--primary)) 100%)`
        }}
      >
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0" style={{
            backgroundImage: `
              linear-gradient(to right, white 1px, transparent 1px),
              linear-gradient(to bottom, white 1px, transparent 1px)
            `,
            backgroundSize: '40px 40px'
          }}></div>
        </div>

        <div className="relative max-w-7xl mx-auto text-center">
          <div className="text-6xl mb-6">{config.icon}</div>
          <h1 className="text-4xl md:text-6xl font-bold mb-6" data-testid="text-platform-heading">
            {config.name}
          </h1>
          <p className="text-xl md:text-2xl mb-4 opacity-95">
            Expert Campaign Management & Strategy
          </p>
          <div className="text-lg opacity-80">{config.stats}</div>
        </div>
      </section>

      <section className="py-20 px-6 bg-background">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-12 text-center" data-testid="text-benefits-heading">
            Why Choose {config.name}?
          </h2>
          
          <div className="grid md:grid-cols-3 gap-8 mb-16">
            {config.benefits.map((benefit, index) => (
              <Card key={index} className="p-6" data-testid={`card-benefit-${index}`}>
                <div className="text-primary mb-4">{benefit.icon}</div>
                <h3 className="text-xl font-semibold text-card-foreground mb-2">{benefit.title}</h3>
                <p className="text-muted-foreground">{benefit.description}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <InquiryForm platform={config.name} onSubmit={handleSubmit} />
    </div>
  );
}
