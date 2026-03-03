import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Badge } from "@/components/ui/badge";

export default function FaqSection() {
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
      question: "What kind of reporting do you provide?",
      answer:
        "We provide comprehensive real-time reporting dashboards with metrics including impressions, clicks, conversions, CTR, CPC, and ROI. You can also schedule automated reports and export data for further analysis.",
    },
  ];

  return (
    <section className="py-20 md:py-32">
      <div className="container mx-auto px-4">
        <div className="mb-16 text-center">
          <Badge variant="outline" className="mb-4">
            FAQ
          </Badge>
          <h2 className="mb-4 text-4xl font-bold tracking-tight text-foreground md:text-5xl">
            Frequently Asked Questions
          </h2>
          <p className="mx-auto max-w-2xl text-lg text-muted-foreground">
            Have questions? We've got answers. If you don't see what you're
            looking for, feel free to contact us.
          </p>
        </div>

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
  );
}
