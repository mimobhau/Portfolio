import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "@/hooks/use-toast";
import { Github, Linkedin, Mail } from "lucide-react";

export const Contact = () => {
  const [loading, setLoading] = useState(false);

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      toast({ title: "Message sent", description: "Thanks for reaching out! I'll get back to you soon." });
      setLoading(false);
      (e.target as HTMLFormElement).reset();
    }, 700);
  };

  return (
    <section id="contact" className="py-20">
      <div className="container mx-auto">
        <h2 className="text-3xl font-bold mb-8">Contact</h2>
        <div className="grid md:grid-cols-2 gap-8">
          <form onSubmit={onSubmit} className="space-y-4">
            <Input name="name" placeholder="Name" required aria-label="Your name" />
            <Input type="email" name="email" placeholder="Email" required aria-label="Your email" />
            <Textarea name="message" placeholder="Message" rows={5} required aria-label="Your message" />
            <Button type="submit" disabled={loading} variant="hero">
              {loading ? "Sending..." : "Send Message"}
            </Button>
          </form>
          <aside className="space-y-4">
            <p className="text-muted-foreground">
              Let’s build something together — I’m just a message away.
            </p>
            <div className="flex items-center gap-4">
              <a href="#" aria-label="GitHub" className="hover-scale text-muted-foreground hover:text-foreground"><Github /></a>
              <a href="#" aria-label="LinkedIn" className="hover-scale text-muted-foreground hover:text-foreground"><Linkedin /></a>
              <a href="#" aria-label="Email" className="hover-scale text-muted-foreground hover:text-foreground"><Mail /></a>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
};
