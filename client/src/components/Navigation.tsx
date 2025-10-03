import { useState } from "react";
import { Link, useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Menu, X } from "lucide-react";
import logoUrl from "@assets/SDM logo B - Copy_1759514183341.png";

export default function Navigation() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [location] = useLocation();

  const platforms = [
    { name: "Facebook Ads", path: "/facebook-ads" },
    { name: "Instagram Ads", path: "/instagram-ads" },
    { name: "Google Ads", path: "/google-ads" },
    { name: "LinkedIn Ads", path: "/linkedin-ads" },
    { name: "YouTube Ads", path: "/youtube-ads" },
    { name: "TikTok Ads", path: "/tiktok-ads" },
    { name: "Reddit Ads", path: "/reddit-ads" },
    { name: "Snapchat Ads", path: "/snapchat-ads" },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 bg-background/95 backdrop-blur-sm border-b border-border z-50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex items-center justify-between h-16">
          <Link href="/" data-testid="link-home">
            <img src={logoUrl} alt="Service Digital Marketing" className="h-10" />
          </Link>

          <div className="hidden md:flex items-center gap-8">
            <Link href="/#about" data-testid="link-about">
              <span className="text-sm font-medium text-foreground hover-elevate px-3 py-2 rounded-md cursor-pointer">
                About Us
              </span>
            </Link>
            
            <div className="relative group">
              <button 
                className="text-sm font-medium text-foreground hover-elevate px-3 py-2 rounded-md"
                data-testid="button-platforms"
              >
                Platforms
              </button>
              <div className="absolute top-full left-0 mt-2 w-56 bg-card border border-card-border rounded-md shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200">
                <div className="p-2 space-y-1">
                  {platforms.map((platform) => (
                    <Link key={platform.path} href={platform.path} data-testid={`link-${platform.path.slice(1)}`}>
                      <span className="block px-3 py-2 text-sm text-card-foreground hover-elevate rounded-md cursor-pointer">
                        {platform.name}
                      </span>
                    </Link>
                  ))}
                </div>
              </div>
            </div>

            <Link href="/#contact" data-testid="link-contact">
              <Button size="default" data-testid="button-get-started">Get Started</Button>
            </Link>
          </div>

          <button
            className="md:hidden"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            data-testid="button-mobile-menu"
          >
            {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <div className="md:hidden bg-card border-t border-card-border animate-slide-in">
          <div className="px-6 py-4 space-y-3">
            <Link href="/#about" data-testid="link-about-mobile">
              <span className="block text-sm font-medium text-card-foreground hover-elevate px-3 py-2 rounded-md cursor-pointer">
                About Us
              </span>
            </Link>
            
            <div className="space-y-1">
              <div className="text-sm font-semibold text-muted-foreground px-3 py-2">Platforms</div>
              {platforms.map((platform) => (
                <Link key={platform.path} href={platform.path} data-testid={`link-${platform.path.slice(1)}-mobile`}>
                  <span className="block pl-6 pr-3 py-2 text-sm text-card-foreground hover-elevate rounded-md cursor-pointer">
                    {platform.name}
                  </span>
                </Link>
              ))}
            </div>

            <Link href="/#contact" data-testid="link-contact-mobile">
              <Button size="default" className="w-full" data-testid="button-get-started-mobile">
                Get Started
              </Button>
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
}
