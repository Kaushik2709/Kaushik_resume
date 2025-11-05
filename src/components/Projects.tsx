import { ExternalLink, Github } from "lucide-react";
import { Button } from "@/components/ui/button";

const Projects = () => {
  const projects = [
    {
      title: "Agomoni 2K25 Website",
      description: "Full-stack event website for college fest with QR-based food distribution system, admin panel, JWT authentication, and bcryptjs password hashing.",
      tech: ["MongoDB", "Express", "React", "Node.js", "JWT"],
      featured: true
    },
    {
      title: "Inventory Manager",
      description: "MERN-based inventory management application to add, update, and delete product records with MongoDB backend and React frontend.",
      tech: ["MERN Stack", "Express", "MongoDB", "React Router"],
      featured: true
    },
    {
      title: "Shop SE Clothing",
      description: "Modern e-commerce platform with advanced filtering, robust cart system, responsive galleries, and secure checkout process.",
      tech: ["React", "JavaScript", "Tailwind CSS"],
      featured: false
    },
    {
      title: "TODO Application",
      description: "Dynamic task management app with state management, local storage persistence, and responsive design for all devices.",
      tech: ["React", "JavaScript", "HTML/CSS"],
      featured: false
    },
    {
      title: "Gemini AI Clones",
      description: "AI-based clone website with dynamic state management, smooth transitions, and modular components for scalability.",
      tech: ["React", "JavaScript", "CSS", "HTML"],
      featured: false
    }
  ];

  return (
    <section id="projects" className="py-20 px-6">
      <div className="container mx-auto max-w-6xl">
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-4">
          Featured <span className="gradient-text">Projects</span>
        </h2>
        <p className="text-center text-muted-foreground mb-12">
          Some of the projects I've worked on recently
        </p>

        <div className="grid md:grid-cols-2 gap-6">
          {projects.map((project, index) => (
            <div 
              key={index}
              className={`glass rounded-xl p-6 hover:border-primary/50 transition-all duration-300 hover:scale-105 animate-fade-in ${
                project.featured ? "md:col-span-2" : ""
              }`}
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="flex items-start justify-between mb-4">
                <h3 className="text-2xl font-bold">{project.title}</h3>
                <div className="flex gap-2">
                  <Button size="icon" variant="ghost" className="hover:bg-primary/10 hover:text-primary">
                    <Github className="w-5 h-5" />
                  </Button>
                  <Button size="icon" variant="ghost" className="hover:bg-primary/10 hover:text-primary">
                    <ExternalLink className="w-5 h-5" />
                  </Button>
                </div>
              </div>
              
              <p className="text-muted-foreground mb-4">{project.description}</p>
              
              <div className="flex flex-wrap gap-2">
                {project.tech.map((tech, i) => (
                  <span 
                    key={i}
                    className="px-3 py-1 text-sm rounded-full bg-primary/10 text-primary border border-primary/20"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
