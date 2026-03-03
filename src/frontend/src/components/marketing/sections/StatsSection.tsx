export default function StatsSection() {
  const stats = [
    {
      value: "10B+",
      label: "Monthly Impressions",
      description: "Served across our network",
    },
    {
      value: "98%",
      label: "Client Satisfaction",
      description: "Based on customer surveys",
    },
    {
      value: "3.2x",
      label: "Average ROI",
      description: "Compared to industry standard",
    },
    {
      value: "500+",
      label: "Active Campaigns",
      description: "Running on our platform",
    },
  ];

  return (
    <section className="py-20 md:py-32">
      <div className="container mx-auto px-4">
        <div className="mb-16 text-center">
          <h2 className="mb-4 text-4xl font-bold tracking-tight text-foreground md:text-5xl">
            Trusted by Leading Brands
          </h2>
          <p className="mx-auto max-w-2xl text-lg text-muted-foreground">
            Join hundreds of companies that trust us to deliver exceptional
            advertising results.
          </p>
        </div>

        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="mb-2 text-5xl font-bold text-foreground md:text-6xl">
                {stat.value}
              </div>
              <div className="mb-1 text-lg font-semibold text-foreground">
                {stat.label}
              </div>
              <div className="text-sm text-muted-foreground">
                {stat.description}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
