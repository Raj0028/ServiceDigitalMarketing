import { Card } from "@/components/ui/card";
import { Target, TrendingUp, Users, Zap } from "lucide-react";

export default function AboutSection() {
  const stats = [
    { label: "Years of Experience", value: "8+", icon: TrendingUp },
    { label: "Founded", value: "2017", icon: Target },
    { label: "Client Retention", value: "95%", icon: Users },
    { label: "Campaign Types", value: "All", icon: Zap }
  ];

  const markets = [
    { name: "United States", flag: "🇺🇸" },
    { name: "Australia", flag: "🇦🇺" },
    { name: "APAC", flag: "🌏" },
    { name: "EMEA", flag: "🌍" }
  ];

  const campaigns = [
    { name: "Lead Generation", description: "Quality leads that convert" },
    { name: "Sales", description: "Direct revenue growth" },
    { name: "Branding", description: "Awareness & recognition" },
    { name: "App Install", description: "User acquisition at scale" }
  ];

  return (
    <section id="about" className="py-20 px-6 bg-card">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold text-card-foreground mb-4" data-testid="text-about-heading">
            About Service Digital Marketing
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            Since 2017, we've been helping businesses across the globe achieve measurable results through strategic paid advertising campaigns.
          </p>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {stats.map((stat, index) => (
            <Card key={index} className="p-6 text-center" data-testid={`card-stat-${index}`}>
              <stat.icon className="h-8 w-8 mx-auto mb-3 text-primary" />
              <div className="text-3xl md:text-4xl font-display font-bold text-primary mb-2">
                {stat.value}
              </div>
              <div className="text-sm text-muted-foreground">{stat.label}</div>
            </Card>
          ))}
        </div>

        <div className="grid md:grid-cols-2 gap-12 mb-16">
          <div>
            <h3 className="text-2xl font-bold text-card-foreground mb-6" data-testid="text-markets-heading">
              Global Market Expertise
            </h3>
            <div className="grid grid-cols-2 gap-4">
              {markets.map((market, index) => (
                <Card key={index} className="p-4 hover-elevate" data-testid={`card-market-${index}`}>
                  <div className="text-3xl mb-2">{market.flag}</div>
                  <div className="font-semibold text-card-foreground">{market.name}</div>
                </Card>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-2xl font-bold text-card-foreground mb-6" data-testid="text-campaigns-heading">
              Campaign Types We Excel At
            </h3>
            <div className="space-y-4">
              {campaigns.map((campaign, index) => (
                <Card key={index} className="p-4 hover-elevate" data-testid={`card-campaign-${index}`}>
                  <div className="font-semibold text-card-foreground mb-1">{campaign.name}</div>
                  <div className="text-sm text-muted-foreground">{campaign.description}</div>
                </Card>
              ))}
            </div>
          </div>
        </div>

        <Card className="p-8 bg-gradient-to-r from-primary/10 to-coral/10 border-primary/20">
          <div className="text-center">
            <h3 className="text-2xl font-bold text-card-foreground mb-4">
              Why Choose Us?
            </h3>
            <p className="text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              We combine data-driven strategies with creative excellence to deliver campaigns that don't just meet targets—they exceed them. Our team of certified specialists brings years of platform-specific expertise to every project, ensuring your advertising budget works harder and smarter.
            </p>
          </div>
        </Card>
      </div>
    </section>
  );
}
