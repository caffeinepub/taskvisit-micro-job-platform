import { Button } from "@/components/ui/button";
import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";

export default function FinalCtaSection() {
  return (
    <section className="border-t border-border bg-gradient-to-b from-accent/10 to-background py-20 md:py-32">
      <div className="container mx-auto px-4">
        <div className="mx-auto max-w-4xl text-center">
          <h2 className="mb-6 text-4xl font-bold tracking-tight text-foreground md:text-5xl lg:text-6xl">
            Ready to Transform Your Advertising?
          </h2>
          <p className="mb-10 text-xl text-muted-foreground md:text-2xl">
            Join hundreds of companies already seeing exceptional results. Get
            started today and see the difference.
          </p>
          <div className="flex flex-col gap-4 sm:flex-row sm:justify-center">
            <Button asChild size="lg" className="rounded-full text-base">
              <Link to="/register">
                Get Started Now <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
            <Button
              asChild
              variant="outline"
              size="lg"
              className="rounded-full text-base"
            >
              <Link to="/login">Learn More</Link>
            </Button>
          </div>
          <p className="mt-8 text-sm text-muted-foreground">
            No credit card required • Free consultation • 24/7 support
          </p>
        </div>
      </div>
    </section>
  );
}
