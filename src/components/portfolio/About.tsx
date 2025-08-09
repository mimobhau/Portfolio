import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { toast } from "@/hooks/use-toast";

export const About = () => {
  return (
    <section id="about" className="py-20">
      <div className="container mx-auto">
        <div className="mx-auto max-w-4xl p-[1px] rounded-2xl gradient-primary shadow-elegant">
          <Card className="rounded-2xl">
            <CardHeader>
              <CardTitle className="text-3xl">About</CardTitle>
            </CardHeader>
            <CardContent className="grid md:grid-cols-[1fr_auto] gap-6 items-center">
              <p className="text-muted-foreground leading-relaxed">
                I’m a MERN stack developer skilled in MongoDB, Express.js, React.js, and Node.js. I create responsive, user-friendly applications with clean, scalable architecture, focusing on performance and modern design.
              </p>
              <div className="justify-self-start md:justify-self-end">
                <Button
                  variant="hero"
                  onClick={() =>
                    toast({ title: "Resume", description: "Resume download coming soon." })
                  }
                >
                  Download Resume
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
};
