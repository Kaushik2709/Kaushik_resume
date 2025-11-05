import { ArrowDown, Github, Linkedin, Mail, Phone, Download } from "lucide-react";
import { Button } from "@/components/ui/button";
import profileImg from "@/assets/profile.jpg";

const Hero = () => {
  return (
    <section id="home" className="min-h-screen flex items-center justify-center relative overflow-hidden">
      {/* Animated gradient background */}
      <div className="absolute inset-0 gradient-bg opacity-20 animate-pulse" />
      
      {/* Floating orbs */}
      <div className="absolute top-20 left-20 w-72 h-72 bg-primary/20 rounded-full blur-3xl animate-float" />
      <div className="absolute bottom-20 right-20 w-96 h-96 bg-secondary/20 rounded-full blur-3xl animate-float" style={{ animationDelay: "2s" }} />
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="flex flex-col md:flex-row items-center justify-between gap-12">
          {/* Content */}
          <div className="flex-1 space-y-6 animate-fade-in">
            <h1 className="text-5xl md:text-7xl font-bold">
              Hi, I'm{" "}
              <span className="gradient-text">Kaushik Mukherjee</span>
            </h1>
            <p className="text-2xl md:text-3xl text-muted-foreground">
              MERN Stack Developer
            </p>
            <p className="text-lg text-muted-foreground max-w-2xl">
              Building full-stack applications that solve real-world problems using modern web technologies.
              Passionate about creating scalable, user-friendly solutions.
            </p>
            
            {/* CTA Buttons */}
            <div className="flex flex-wrap gap-4">
              <Button 
                size="lg" 
                className="bg-primary hover:bg-primary/90 text-primary-foreground animate-glow"
                onClick={() => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })}
              >
                View My Work
              </Button>
              <Button 
                size="lg" 
                variant="outline"
                className="border-primary/50 hover:bg-primary/10"
                onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
              >
                Get In Touch
              </Button>
              <Button 
                size="lg" 
                variant="outline"
                className="border-secondary/50 hover:bg-secondary/10"
                asChild
              >
                <a href="/Kaushik_Mukherjee_Resume.pdf" download="Kaushik_Mukherjee_Resume.pdf">
                  Download Resume
                </a>
              </Button>
            </div>

            {/* Social Links */}
            <div className="flex gap-4 pt-4">
              <a href="https://github.com/Kaushikcoder2005" target="_blank" rel="noopener noreferrer">
                <Button size="icon" variant="ghost" className="hover:bg-primary/10 hover:text-primary">
                  <Github className="w-5 h-5" />
                </Button>
              </a>
              <a href="https://linkedin.com/in/Kaushik" target="_blank" rel="noopener noreferrer">
                <Button size="icon" variant="ghost" className="hover:bg-primary/10 hover:text-primary">
                  <Linkedin className="w-5 h-5" />
                </Button>
              </a>
              <a href="mailto:kaushik2005m@gmail.com">
                <Button size="icon" variant="ghost" className="hover:bg-primary/10 hover:text-primary">
                  <Mail className="w-5 h-5" />
                </Button>
              </a>
              <a href="tel:8100610609">
                <Button size="icon" variant="ghost" className="hover:bg-primary/10 hover:text-primary">
                  <Phone className="w-5 h-5" />
                </Button>
              </a>
            </div>
          </div>

          {/* Profile Image */}
          <div className="flex-shrink-0 animate-fade-in" style={{ animationDelay: "0.3s" }}>
            <div className="relative">
              <div className="absolute inset-0 gradient-bg blur-2xl opacity-50 rounded-full" />
              <img 
                src={profileImg} 
                alt="Kaushik Mukherjee" 
                className="relative w-64 h-64 md:w-80 md:h-80 rounded-full object-cover border-4 border-primary/50 shadow-2xl"
              />
            </div>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <ArrowDown className="w-6 h-6 text-muted-foreground" />
        </div>
      </div>
    </section>
  );
};

export default Hero;
