import { Badge } from "@/components/ui/badge";
import { ArrowRight } from "lucide-react";

export default function HowItWorksSection() {
  const steps = [
    {
      number: "01",
      title: "Define Your Goals",
      description:
        "Tell us about your target audience, budget, and campaign objectives. Our team will help you craft the perfect strategy.",
    },
    {
      number: "02",
      title: "Launch Your Campaign",
      description:
        "We set up your campaigns with optimized targeting, creative assets, and bidding strategies for maximum impact.",
    },
    {
      number: "03",
      title: "Monitor & Optimize",
      description:
        "Track real-time performance through our dashboard while our AI continuously optimizes for better results.",
    },
    {
      number: "04",
      title: "Scale Your Success",
      description:
        "As your campaigns perform, we help you scale efficiently to reach more customers and drive greater ROI.",
    },
  ];

  return (
    <section
      id="how-it-works"
      className="scroll-mt-16 border-y border-border bg-accent/5 py-20 md:py-32"
    >
      <div className="container mx-auto px-4">
        <div className="mb-16 text-center">
          <Badge variant="outline" className="mb-4">
            How It Works
          </Badge>
          <h2 className="mb-4 text-4xl font-bold tracking-tight text-foreground md:text-5xl">
            Simple Process, Powerful Results
          </h2>
          <p className="mx-auto max-w-2xl text-lg text-muted-foreground">
            Get started in minutes and see results in days. Our streamlined
            process makes advertising easy.
          </p>
        </div>

        <div className="mx-auto max-w-5xl">
          <div className="grid gap-8 md:grid-cols-2">
            {steps.map((step, idx) => (
              <div key={step.title} className="group relative">
                <div className="rounded-2xl border border-border bg-card p-8 transition-all hover:shadow-lg">
                  <div className="mb-4 text-6xl font-bold text-primary/20 transition-colors group-hover:text-primary/40">
                    {step.number}
                  </div>
                  <h3 className="mb-3 text-2xl font-bold text-card-foreground">
                    {step.title}
                  </h3>
                  <p className="text-muted-foreground">{step.description}</p>
                </div>
                {idx < steps.length - 1 && (
                  <div className="absolute -bottom-4 left-1/2 hidden -translate-x-1/2 md:block lg:left-full lg:top-1/2 lg:-translate-y-1/2 lg:translate-x-0">
                    <ArrowRight className="h-8 w-8 text-muted-foreground/30 lg:rotate-0" />
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
