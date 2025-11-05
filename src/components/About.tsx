import { Code2, Rocket, Users } from "lucide-react";

const About = () => {
  const highlights = [
    {
      icon: Code2,
      title: "Full-Stack Development",
      description: "Expertise in MERN stack with focus on scalable architecture and clean code"
    },
    {
      icon: Rocket,
      title: "Problem Solver",
      description: "Building real-world solutions for local businesses and educational institutions"
    },
    {
      icon: Users,
      title: "Collaborative",
      description: "Working closely with designers and stakeholders to deliver exceptional results"
    }
  ];

  return (
    <section id="about" className="py-20 px-6">
      <div className="container mx-auto max-w-6xl">
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-12">
          About <span className="gradient-text">Me</span>
        </h2>

        <div className="glass rounded-2xl p-8 md:p-12 mb-12 animate-fade-in">
          <p className="text-lg text-muted-foreground leading-relaxed mb-6">
            I'm a passionate MERN Stack Developer with over 2 years of experience building full-stack applications. 
            My journey in web development started with a curiosity to solve real-world problems through code, and it has 
            evolved into creating scalable, user-friendly solutions for businesses and educational institutions.
          </p>
          <p className="text-lg text-muted-foreground leading-relaxed">
            I specialize in developing secure, high-performance applications using MongoDB, Express.js, React, and Node.js. 
            From implementing JWT-based authentication to building RESTful APIs, I'm committed to writing clean, maintainable 
            code that makes a difference. When I'm not coding, I'm exploring new technologies and contributing to projects 
            that digitize and improve local processes.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {highlights.map((highlight, index) => (
            <div 
              key={index}
              className="glass rounded-xl p-6 hover:border-primary/50 transition-all duration-300 hover:scale-105 animate-fade-in"
              style={{ animationDelay: `${index * 0.2}s` }}
            >
              <div className="w-12 h-12 rounded-lg bg-primary/20 flex items-center justify-center mb-4">
                <highlight.icon className="w-6 h-6 text-primary" />
              </div>
              <h3 className="text-xl font-semibold mb-2">{highlight.title}</h3>
              <p className="text-muted-foreground">{highlight.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default About;
