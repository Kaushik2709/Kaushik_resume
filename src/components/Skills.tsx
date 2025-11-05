const Skills = () => {
  const skillCategories = [
    {
      category: "Frontend",
      skills: ["HTML5", "CSS3", "JavaScript", "React.js", "Tailwind CSS", "GSAP"]
    },
    {
      category: "Backend",
      skills: ["Node.js", "Express.js", "MongoDB", "API Integration", "JWT Authentication"]
    },
    {
      category: "Tools & Others",
      skills: ["Git", "WordPress", "Responsive Design", "Performance Optimization"]
    }
  ];

  return (
    <section id="skills" className="py-20 px-6 bg-muted/20">
      <div className="container mx-auto max-w-6xl">
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-12">
          Technical <span className="gradient-text">Skills</span>
        </h2>

        <div className="grid md:grid-cols-3 gap-8">
          {skillCategories.map((category, index) => (
            <div 
              key={index}
              className="glass rounded-xl p-6 animate-fade-in"
              style={{ animationDelay: `${index * 0.2}s` }}
            >
              <h3 className="text-2xl font-bold mb-6 text-primary">{category.category}</h3>
              <div className="flex flex-wrap gap-3">
                {category.skills.map((skill, i) => (
                  <span 
                    key={i}
                    className="px-4 py-2 rounded-lg bg-background/50 hover:bg-primary/10 hover:text-primary transition-all duration-300 cursor-default border border-border hover:border-primary/50"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="glass rounded-xl p-8 mt-8 animate-fade-in" style={{ animationDelay: "0.6s" }}>
          <p className="text-center text-muted-foreground">
            Proficient in responsive design and front-end development frameworks. 
            Knowledgeable in modern web design principles, cross-browser compatibility, and performance optimization.
          </p>
        </div>
      </div>
    </section>
  );
};

export default Skills;
