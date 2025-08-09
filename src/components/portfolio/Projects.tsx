import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel";
import projectAnalytics from "@/assets/project-analytics.jpg";
import projectLanding from "@/assets/project-landing.jpg";
import projectShop from "@/assets/project-shop.jpg";

const projects = [
  {
    title: "Analytics Dashboard",
    image: projectAnalytics,
    description: "Interactive dashboard with charts, auth, and role-based access.",
    stack: ["React", "Node.js", "MongoDB", "Recharts"],
    demo: "#",
    repo: "#",
  },
  {
    title: "Landing Page Builder",
    image: projectLanding,
    description: "Component-driven landing pages with A/B testing hooks.",
    stack: ["React", "Tailwind", "Framer Motion"],
    demo: "#",
    repo: "#",
  },
  {
    title: "Ecommerce UI",
    image: projectShop,
    description: "Product grid, filters, cart preview and checkout skeleton.",
    stack: ["React", "Express", "MongoDB"],
    demo: "#",
    repo: "#",
  },
];

export const Projects = () => {
  return (
    <section id="projects" className="py-20 bg-projects">
      <div className="container mx-auto">
        <h2 className="text-4xl font-extrabold mb-8 tracking-tight">Projects</h2>
        <div className="relative">
          <Carousel opts={{ loop: true }} className="w-full">
            <CarouselContent>
              {projects.map((p) => (
                <CarouselItem key={p.title} className="md:basis-1/2 lg:basis-1/3">
                  <Dialog>
                    <DialogTrigger asChild>
                      <Card className="bg-surface text-surface-foreground border-border/30 hover-scale cursor-pointer h-full">
                        <CardHeader>
                          <CardTitle className="text-xl">{p.title}</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                          <img src={p.image} alt={`${p.title} preview mockup`} className="w-full h-40 object-cover rounded-md" loading="lazy" />
                          <p className="text-sm text-muted-foreground">{p.description}</p>
                          <div className="flex flex-wrap gap-2 pt-2">
                            {p.stack.map((t) => (
                              <Badge key={t} variant="secondary">#{t}</Badge>
                            ))}
                          </div>
                        </CardContent>
                      </Card>
                    </DialogTrigger>
                    <DialogContent className="max-w-2xl">
                      <DialogHeader>
                        <DialogTitle>{p.title}</DialogTitle>
                        <DialogDescription>{p.description}</DialogDescription>
                      </DialogHeader>
                      <img src={p.image} alt={`${p.title} large preview`} className="w-full rounded-md" loading="lazy" />
                      <div className="flex gap-3 pt-2">
                        <a href={p.demo} target="_blank" rel="noreferrer">
                          <Button>Live Demo</Button>
                        </a>
                        <a href={p.repo} target="_blank" rel="noreferrer">
                          <Button variant="secondary">GitHub</Button>
                        </a>
                      </div>
                    </DialogContent>
                  </Dialog>
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPrevious className="bg-background/80" />
            <CarouselNext className="bg-background/80" />
          </Carousel>
        </div>
      </div>
    </section>
  );
};
