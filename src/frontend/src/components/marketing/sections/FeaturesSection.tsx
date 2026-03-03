import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  BarChart3,
  Shield,
  Target,
  TrendingUp,
  Users,
  Zap,
} from "lucide-react";

export default function FeaturesSection() {
  const features = [
    {
      icon: Target,
      title: "Precision Targeting",
      description:
        "Reach your ideal audience with advanced demographic, behavioral, and contextual targeting options.",
      badge: "Core",
    },
    {
      icon: TrendingUp,
      title: "Real-Time Optimization",
      description:
        "AI-powered algorithms continuously optimize your campaigns for maximum performance and ROI.",
      badge: "AI-Powered",
    },
    {
      icon: Shield,
      title: "Brand Safety",
      description:
        "Protect your brand with advanced fraud detection and premium publisher vetting.",
      badge: "Security",
    },
    {
      icon: Zap,
      title: "Lightning Fast",
      description:
        "Sub-100ms response times ensure your ads are delivered instantly to the right users.",
      badge: "Performance",
    },
    {
      icon: BarChart3,
      title: "Advanced Analytics",
      description:
        "Comprehensive reporting and insights to track every aspect of your campaign performance.",
      badge: "Analytics",
    },
    {
      icon: Users,
      title: "Audience Insights",
      description:
        "Deep understanding of your audience behavior and preferences to inform strategy.",
      badge: "Intelligence",
    },
  ];

  return (
    <section id="features" className="scroll-mt-16 py-20 md:py-32">
      <div className="container mx-auto px-4">
        <div className="mb-16 text-center">
          <Badge variant="outline" className="mb-4">
            Features
          </Badge>
          <h2 className="mb-4 text-4xl font-bold tracking-tight text-foreground md:text-5xl">
            Everything You Need to Succeed
          </h2>
          <p className="mx-auto max-w-2xl text-lg text-muted-foreground">
            Our platform combines cutting-edge technology with intuitive design
            to deliver exceptional advertising results.
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {features.map((feature) => (
            <Card
              key={feature.title}
              className="group transition-all hover:shadow-lg hover:shadow-primary/5 hover:-translate-y-1"
            >
              <CardHeader>
                <div className="mb-4 flex items-center justify-between">
                  <div className="rounded-xl bg-accent p-3 transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                    <feature.icon className="h-6 w-6" />
                  </div>
                  <Badge variant="secondary" className="text-xs">
                    {feature.badge}
                  </Badge>
                </div>
                <CardTitle className="text-xl">{feature.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">{feature.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
