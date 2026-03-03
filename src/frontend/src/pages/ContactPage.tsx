import { Clock, Mail, MessageSquare } from "lucide-react";
import ContactForm from "../components/marketing/ContactForm";

export default function ContactPage() {
  return (
    <div className="bg-background">
      {/* Hero Section */}
      <section className="border-b border-border bg-gradient-to-b from-accent/20 to-background py-20">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-3xl text-center">
            <h1 className="mb-6 text-5xl font-bold tracking-tight text-foreground md:text-6xl">
              Get in Touch
            </h1>
            <p className="text-xl text-muted-foreground">
              Have questions about our platform? We'd love to hear from you.
              Send us a message and we'll respond as soon as possible.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="mx-auto grid max-w-5xl gap-12 lg:grid-cols-2">
            {/* Contact Info */}
            <div>
              <h2 className="mb-6 text-3xl font-bold text-foreground">
                Let's Talk
              </h2>
              <p className="mb-8 text-lg text-muted-foreground">
                Whether you're looking to launch your first campaign or scale
                your existing advertising efforts, our team is ready to help you
                succeed.
              </p>

              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="rounded-xl bg-accent p-3">
                    <Mail className="h-6 w-6 text-accent-foreground" />
                  </div>
                  <div>
                    <h3 className="mb-1 font-semibold text-foreground">
                      Email Us
                    </h3>
                    <p className="text-muted-foreground">
                      We'll respond within 24 hours
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="rounded-xl bg-accent p-3">
                    <Clock className="h-6 w-6 text-accent-foreground" />
                  </div>
                  <div>
                    <h3 className="mb-1 font-semibold text-foreground">
                      Response Time
                    </h3>
                    <p className="text-muted-foreground">
                      Average response time: 4 hours
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="rounded-xl bg-accent p-3">
                    <MessageSquare className="h-6 w-6 text-accent-foreground" />
                  </div>
                  <div>
                    <h3 className="mb-1 font-semibold text-foreground">
                      Support
                    </h3>
                    <p className="text-muted-foreground">
                      24/7 technical support available
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div>
              <ContactForm />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
