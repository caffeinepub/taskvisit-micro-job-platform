import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Quote } from "lucide-react";

export default function TestimonialsSection() {
  const testimonials = [
    {
      quote:
        "This platform transformed our advertising strategy. We've seen a 250% increase in conversions and our ROI has never been better.",
      author: "Sarah Johnson",
      role: "Marketing Director",
      company: "TechCorp",
      initials: "SJ",
    },
    {
      quote:
        "The targeting capabilities are incredible. We can reach exactly the audience we want with precision we never had before.",
      author: "Michael Chen",
      role: "CEO",
      company: "GrowthLabs",
      initials: "MC",
    },
    {
      quote:
        "Outstanding support and results. The team helped us optimize our campaigns and we doubled our customer acquisition.",
      author: "Emily Rodriguez",
      role: "Head of Growth",
      company: "StartupX",
      initials: "ER",
    },
  ];

  return (
    <section className="border-y border-border bg-accent/5 py-20 md:py-32">
      <div className="container mx-auto px-4">
        <div className="mb-16 text-center">
          <Badge variant="outline" className="mb-4">
            Testimonials
          </Badge>
          <h2 className="mb-4 text-4xl font-bold tracking-tight text-foreground md:text-5xl">
            What Our Clients Say
          </h2>
          <p className="mx-auto max-w-2xl text-lg text-muted-foreground">
            Don't just take our word for it. Here's what our clients have to say
            about working with us.
          </p>
        </div>

        <div className="mx-auto grid max-w-6xl gap-8 md:grid-cols-3">
          {testimonials.map((testimonial) => (
            <Card
              key={testimonial.author}
              className="relative overflow-hidden transition-all hover:shadow-lg"
            >
              <CardContent className="p-8">
                <Quote className="mb-4 h-8 w-8 text-primary/20" />
                <p className="mb-6 text-card-foreground">{testimonial.quote}</p>
                <div className="flex items-center gap-4">
                  <Avatar>
                    <AvatarFallback className="bg-primary text-primary-foreground">
                      {testimonial.initials}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <div className="font-semibold text-card-foreground">
                      {testimonial.author}
                    </div>
                    <div className="text-sm text-muted-foreground">
                      {testimonial.role}, {testimonial.company}
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
