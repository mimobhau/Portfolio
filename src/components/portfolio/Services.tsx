import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Code2, Monitor, Server, Palette } from "lucide-react";

const items = [
  { icon: Code2, title: "Full-Stack Web Development", desc: "MERN-based solutions from idea to deployment." },
  { icon: Monitor, title: "Frontend Development", desc: "Responsive UI with React.js and Tailwind CSS." },
  { icon: Server, title: "Backend Development", desc: "REST APIs, authentication, database integration." },
  { icon: Palette, title: "UI/UX Implementation", desc: "Mobile-first, user-friendly designs." },
];

export const Services = () => {
  return (
    <section id="services" className="py-20">
      <div className="container mx-auto">
        <h2 className="text-3xl font-bold mb-8">Services</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {items.map(({ icon: Icon, title, desc }) => (
            <Card key={title} className="hover-scale">
              <CardHeader>
                <div className="size-10 rounded-lg bg-secondary flex items-center justify-center">
                  <Icon className="text-primary" />
                </div>
                <CardTitle className="mt-3">{title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground text-sm leading-relaxed">{desc}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};
