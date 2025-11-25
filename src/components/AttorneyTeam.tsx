import { Card } from "@/components/ui/card";
import attorney1 from "@/assets/attorney-1.jpg";
import attorney2 from "@/assets/attorney-2.jpg";


const attorneys = [
  {
    name: "Dean Greer",
    title: "Owner / Attorney",
    specialization: "Bankruptcy, Disability & Personal Injury",
    image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=400",
    bio: "25+ years of experience helping clients find financial relief and secure disability benefits. The region's first Certified Consumer Bankruptcy Law Specialist.",
  },
  {
    name: "David Nevada Darnell",
    title: "Associate Attorney",
    specialization: "Social Security Disability",
    image: attorney2,
    bio: "Dedicated advocate for disability rights, helping clients navigate the complex SSDI and SSI application and appeals process.",
  },
  {
    name: "Jeremy D. Jones",
    title: "Associate Attorney / Bristol Office Manager",
    specialization: "Consumer and Business Bankruptcy Law",
    image: "https://images.unsplash.com/photo-1556157382-97eda2d62296?auto=format&fit=crop&q=80&w=400",
    bio: "Jeremy joined the firm in 2013 and manages the Bristol office. He specializes in consumer and business bankruptcy law."
  }
];

export const AttorneyTeam = () => {
  return (
    <section className="py-24 bg-background">
      <div className="container px-4 mx-auto">
        <div className="text-center mb-16 fade-in">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">Meet Our Team</h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Experienced attorneys dedicated to achieving the best outcomes for our clients
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
          {attorneys.map((attorney, index) => (
            <Card
              key={index}
              className="overflow-hidden hover-lift border-border/50"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="aspect-square overflow-hidden">
                <img
                  src={attorney.image}
                  alt={`${attorney.name} - ${attorney.title}`}
                  className="w-full h-full object-cover transition-transform duration-500 hover:scale-110"
                />
              </div>
              <div className="p-6">
                <h3 className="text-2xl font-semibold mb-1">{attorney.name}</h3>
                <p className="text-accent font-medium mb-2">{attorney.title}</p>
                <p className="text-sm text-muted-foreground mb-4">{attorney.specialization}</p>
                <p className="text-foreground/80 leading-relaxed">{attorney.bio}</p>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};
