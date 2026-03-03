import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

export default function FaqPage() {
  const faqs = [
    {
      question: "How does your advertising platform work?",
      answer:
        "Our platform connects advertisers with premium publishers through real-time bidding technology. We use advanced algorithms to match ads with the most relevant audiences, ensuring optimal performance for your campaigns.",
    },
    {
      question: "What types of ad formats do you support?",
      answer:
        "We support a wide range of ad formats including display banners, native ads, video ads, and mobile interstitials. All formats are optimized for maximum engagement and conversion rates.",
    },
    {
      question: "How do I get started?",
      answer:
        "Getting started is easy! Simply contact our team through the contact form, and we'll set up a consultation to understand your needs. We'll guide you through account setup and campaign launch.",
    },
    {
      question: "What is your minimum budget requirement?",
      answer:
        "We work with businesses of all sizes. Our minimum campaign budget starts at $500, but we recommend at least $2,000 for optimal results and meaningful data collection.",
    },
    {
      question: "How do you ensure ad quality and brand safety?",
      answer:
        "We have strict quality controls and brand safety measures in place. All publishers are vetted, and we use advanced fraud detection systems to ensure your ads appear in safe, high-quality environments.",
    },
    {
      question: "Can I target specific audiences?",
      answer:
        "Absolutely! Our platform offers sophisticated targeting options including demographics, interests, behaviors, location, device type, and more. You can create highly specific audience segments for your campaigns.",
    },
    {
      question: "What kind of reporting do you provide?",
      answer:
        "We provide comprehensive real-time reporting dashboards with metrics including impressions, clicks, conversions, CTR, CPC, and ROI. You can also schedule automated reports and export data for further analysis.",
    },
    {
      question: "Do you offer support?",
      answer:
        "Yes! We provide dedicated account management and 24/7 technical support. Our team is always available to help optimize your campaigns and answer any questions.",
    },
  ];

  return (
    <div className="bg-background">
      {/* Hero Section */}
      <section className="border-b border-border bg-gradient-to-b from-accent/20 to-background py-20">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-3xl text-center">
            <h1 className="mb-6 text-5xl font-bold tracking-tight text-foreground md:text-6xl">
              Frequently Asked Questions
            </h1>
            <p className="text-xl text-muted-foreground">
              Find answers to common questions about our advertising platform
              and services.
            </p>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-3xl">
            <Accordion type="single" collapsible className="space-y-4">
              {faqs.map((faq, index) => (
                <AccordionItem
                  key={faq.question}
                  value={`item-${index}`}
                  className="rounded-xl border border-border bg-card px-6"
                >
                  <AccordionTrigger className="text-left text-lg font-semibold text-card-foreground hover:no-underline">
                    {faq.question}
                  </AccordionTrigger>
                  <AccordionContent className="text-muted-foreground">
                    {faq.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="border-t border-border bg-accent/10 py-20">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="mb-4 text-3xl font-bold text-foreground">
              Still have questions?
            </h2>
            <p className="mb-8 text-lg text-muted-foreground">
              Our team is here to help. Get in touch and we'll respond as soon
              as possible.
            </p>
            <a
              href="/contact"
              className="inline-flex items-center justify-center rounded-full bg-primary px-8 py-3 text-base font-semibold text-primary-foreground transition-all hover:bg-primary/90 hover:shadow-lg"
            >
              Contact Us
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
