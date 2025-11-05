import { Mail, Phone, Github, Linkedin } from "lucide-react";
import { Button } from "@/components/ui/button";

const Contact = () => {
  const contactInfo = [
    {
      icon: Mail,
      label: "Email",
      value: "kaushik2005m@gmail.com",
      href: "mailto:kaushik2005m@gmail.com"
    },
    {
      icon: Phone,
      label: "Phone",
      value: "+91 8100610609",
      href: "tel:8100610609"
    },
    {
      icon: Github,
      label: "GitHub",
      value: "Kaushikcoder2005",
      href: "https://github.com/Kaushikcoder2005"
    },
    {
      icon: Linkedin,
      label: "LinkedIn",
      value: "Kaushik",
      href: "https://linkedin.com/in/Kaushik"
    }
  ];

  return (
    <section id="contact" className="py-20 px-6">
      <div className="container mx-auto max-w-4xl">
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-4">
          Get In <span className="gradient-text">Touch</span>
        </h2>
        <p className="text-center text-muted-foreground mb-12">
          I'm always open to discussing new projects, creative ideas, or opportunities to be part of your vision.
        </p>

        <div className="glass rounded-2xl p-8 md:p-12 animate-fade-in">
          <div className="grid md:grid-cols-2 gap-6">
            {contactInfo.map((contact, index) => (
              <a
                key={index}
                href={contact.href}
                target={contact.href.startsWith('http') ? '_blank' : undefined}
                rel={contact.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                className="flex items-start gap-4 p-4 rounded-lg hover:bg-primary/5 transition-all duration-300 group"
              >
                <div className="w-12 h-12 rounded-lg bg-primary/20 flex items-center justify-center flex-shrink-0 group-hover:bg-primary/30 transition-colors">
                  <contact.icon className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground mb-1">{contact.label}</p>
                  <p className="font-medium group-hover:text-primary transition-colors">{contact.value}</p>
                </div>
              </a>
            ))}
          </div>

          <div className="mt-8 pt-8 border-t border-border text-center">
            <p className="text-muted-foreground mb-4">
              Let's create something amazing together!
            </p>
            <div className="flex flex-wrap gap-4 justify-center">
              <Button 
                size="lg"
                className="bg-primary hover:bg-primary/90 text-primary-foreground"
                onClick={() => window.location.href = 'mailto:kaushik2005m@gmail.com'}
              >
                Send Me an Email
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
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
