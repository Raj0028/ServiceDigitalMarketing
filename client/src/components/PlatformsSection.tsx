import PlatformCard from "./PlatformCard";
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

export default function PlatformsSection() {
  const platforms = [
    {
      icon: <SiFacebook className="text-[#1877F2]" />,
      name: "Facebook Ads",
      description: "Reach 2.9B users with precise targeting and drive conversions through the world's largest social network.",
      path: "/facebook-ads",
      color: "#1877F2"
    },
    {
      icon: <SiInstagram className="text-[#E4405F]" />,
      name: "Instagram Ads",
      description: "Engage visual audiences with stunning stories and feed ads that convert browsers into customers.",
      path: "/instagram-ads",
      color: "#E4405F"
    },
    {
      icon: <SiGoogle className="text-[#4285F4]" />,
      name: "Google Ads",
      description: "Capture high-intent searchers and dominate the world's largest search engine with strategic campaigns.",
      path: "/google-ads",
      color: "#4285F4"
    },
    {
      icon: <SiLinkedin className="text-[#0A66C2]" />,
      name: "LinkedIn Ads",
      description: "Connect with decision-makers and professionals in the world's premier B2B advertising platform.",
      path: "/linkedin-ads",
      color: "#0A66C2"
    },
    {
      icon: <SiYoutube className="text-[#FF0000]" />,
      name: "YouTube Ads",
      description: "Tell your story with video ads that engage 2B+ users on the world's second-largest search engine.",
      path: "/youtube-ads",
      color: "#FF0000"
    },
    {
      icon: <SiTiktok className="text-[#000000]" />,
      name: "TikTok Ads",
      description: "Reach younger demographics with viral short-form video content that drives brand awareness.",
      path: "/tiktok-ads",
      color: "#000000"
    },
    {
      icon: <SiReddit className="text-[#FF4500]" />,
      name: "Reddit Ads",
      description: "Engage passionate communities with authentic advertising that resonates with niche audiences.",
      path: "/reddit-ads",
      color: "#FF4500"
    },
    {
      icon: <SiSnapchat className="text-[#FFFC00]" />,
      name: "Snapchat Ads",
      description: "Connect with Gen Z through immersive AR experiences and full-screen vertical video ads.",
      path: "/snapchat-ads",
      color: "#FFFC00"
    }
  ];

  return (
    <section className="py-20 px-6 bg-background">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4" data-testid="text-platforms-heading">
            Advertising Platforms We Master
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Expert campaign management across every major advertising platform to maximize your ROI
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {platforms.map((platform) => (
            <PlatformCard key={platform.path} {...platform} />
          ))}
        </div>
      </div>
    </section>
  );
}
