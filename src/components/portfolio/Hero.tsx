import { motion } from "framer-motion";
import profileAvatar from "@/assets/profile-avatar.jpg";
import { Button } from "@/components/ui/button";

export const Hero = () => {
  return (
    <section id="home" className="relative overflow-hidden bg-hero">
      <div className="absolute inset-0 pointer-events-none" aria-hidden>
        <motion.div
          className="absolute size-72 rounded-full blur-3xl opacity-40 gradient-primary"
          initial={{ x: 200, y: 200 }}
          whileInView={{ opacity: 0.5 }}
          transition={{ type: "spring", stiffness: 60, damping: 15 }}
          animate={{}}
        />
      </div>
      <div className="container mx-auto grid md:grid-cols-2 gap-10 items-center min-h-[78vh] py-16">
        <div className="text-left text-hero-foreground animate-fade-in">
          <p className="text-sm text-muted-foreground mb-2">Hi, my name is</p>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold leading-tight mb-4">
            Tanveer Hossain
          </h1>
          <h2 className="text-2xl sm:text-3xl font-semibold text-primary mb-4">
            Turning ideas into fast, beautiful web apps
          </h2>
          <p className="text-muted-foreground max-w-xl mb-6">
            MERN stack developer crafting responsive, scalable applications with clean architecture and modern UI.
          </p>
          <div className="flex items-center gap-4">
            <a href="#projects">
              <Button variant="hero">View My Work</Button>
            </a>
            <a href="#contact" className="story-link">Contact</a>
          </div>
        </div>
        <div className="flex justify-center md:justify-end animate-scale-in">
          <div className="relative p-1 rounded-full shadow-glow">
            <div className="rounded-full p-1 bg-gradient-to-b from-primary/40 to-accent/40">
              <img
                src={profileAvatar}
                alt="Portrait illustration of Tanveer Hossain, MERN Stack Developer"
                className="block size-56 sm:size-64 rounded-full object-cover"
                loading="lazy"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
