import { Building2, Target, Users, Zap } from "lucide-react";

export default function AboutPage() {
  return (
    <div className="bg-background">
      {/* Hero Section */}
      <section className="border-b border-border bg-gradient-to-b from-accent/20 to-background py-20">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-3xl text-center">
            <h1 className="mb-6 text-5xl font-bold tracking-tight text-foreground md:text-6xl">
              About Our Company
            </h1>
            <p className="text-xl text-muted-foreground">
              We're revolutionizing digital advertising with cutting-edge
              technology and data-driven insights.
            </p>
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-4xl">
            <div className="mb-16 text-center">
              <h2 className="mb-4 text-3xl font-bold text-foreground md:text-4xl">
                Our Mission
              </h2>
              <p className="text-lg text-muted-foreground">
                To empower businesses with intelligent advertising solutions
                that drive real results and maximize ROI.
              </p>
            </div>

            <div className="grid gap-8 md:grid-cols-2">
              <div className="rounded-2xl border border-border bg-card p-8 transition-all hover:shadow-lg">
                <div className="mb-4 inline-flex rounded-xl bg-accent p-3">
                  <Target className="h-6 w-6 text-accent-foreground" />
                </div>
                <h3 className="mb-3 text-xl font-semibold text-card-foreground">
                  Precision Targeting
                </h3>
                <p className="text-muted-foreground">
                  We leverage advanced algorithms to connect advertisers with
                  their ideal audience, ensuring every impression counts.
                </p>
              </div>

              <div className="rounded-2xl border border-border bg-card p-8 transition-all hover:shadow-lg">
                <div className="mb-4 inline-flex rounded-xl bg-accent p-3">
                  <Zap className="h-6 w-6 text-accent-foreground" />
                </div>
                <h3 className="mb-3 text-xl font-semibold text-card-foreground">
                  Real-Time Optimization
                </h3>
                <p className="text-muted-foreground">
                  Our platform continuously analyzes campaign performance and
                  automatically adjusts to maximize your advertising
                  effectiveness.
                </p>
              </div>

              <div className="rounded-2xl border border-border bg-card p-8 transition-all hover:shadow-lg">
                <div className="mb-4 inline-flex rounded-xl bg-accent p-3">
                  <Users className="h-6 w-6 text-accent-foreground" />
                </div>
                <h3 className="mb-3 text-xl font-semibold text-card-foreground">
                  Partner Success
                </h3>
                <p className="text-muted-foreground">
                  We're committed to the success of both advertisers and
                  publishers, creating a thriving ecosystem for all.
                </p>
              </div>

              <div className="rounded-2xl border border-border bg-card p-8 transition-all hover:shadow-lg">
                <div className="mb-4 inline-flex rounded-xl bg-accent p-3">
                  <Building2 className="h-6 w-6 text-accent-foreground" />
                </div>
                <h3 className="mb-3 text-xl font-semibold text-card-foreground">
                  Enterprise Scale
                </h3>
                <p className="text-muted-foreground">
                  Built to handle billions of impressions with enterprise-grade
                  reliability and performance at any scale.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="border-t border-border bg-accent/10 py-20">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-4xl">
            <h2 className="mb-12 text-center text-3xl font-bold text-foreground md:text-4xl">
              Our Values
            </h2>
            <div className="space-y-6">
              <div className="rounded-xl border border-border bg-card p-6">
                <h3 className="mb-2 text-xl font-semibold text-card-foreground">
                  Innovation First
                </h3>
                <p className="text-muted-foreground">
                  We constantly push boundaries to deliver the most advanced
                  advertising technology in the industry.
                </p>
              </div>
              <div className="rounded-xl border border-border bg-card p-6">
                <h3 className="mb-2 text-xl font-semibold text-card-foreground">
                  Transparency
                </h3>
                <p className="text-muted-foreground">
                  Clear reporting, honest communication, and full visibility
                  into campaign performance.
                </p>
              </div>
              <div className="rounded-xl border border-border bg-card p-6">
                <h3 className="mb-2 text-xl font-semibold text-card-foreground">
                  Customer Obsession
                </h3>
                <p className="text-muted-foreground">
                  Your success is our success. We go above and beyond to ensure
                  you achieve your advertising goals.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
