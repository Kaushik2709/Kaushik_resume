import { Calendar, MapPin } from "lucide-react";

const Experience = () => {
  return (
    <section id="experience" className="py-20 px-6 bg-muted/20">
      <div className="container mx-auto max-w-6xl">
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-12">
          Work <span className="gradient-text">Experience</span>
        </h2>

        <div className="glass rounded-2xl p-8 md:p-12 animate-fade-in">
          <div className="flex flex-col md:flex-row md:items-start md:justify-between mb-6">
            <div>
              <h3 className="text-2xl font-bold mb-2">MERN Stack Developer</h3>
              <p className="text-xl text-primary mb-2">Freelance</p>
            </div>
            <div className="flex flex-col md:items-end gap-2">
              <div className="flex items-center gap-2 text-muted-foreground">
                <Calendar className="w-4 h-4" />
                <span>May 2022 - Present</span>
              </div>
              <div className="flex items-center gap-2 text-muted-foreground">
                <MapPin className="w-4 h-4" />
                <span>Remote</span>
              </div>
            </div>
          </div>

          <ul className="space-y-4 text-muted-foreground">
            <li className="flex gap-3">
              <span className="text-primary mt-1">▹</span>
              <span>Developed full-stack applications using MongoDB, Express.js, React, and Node.js for event management, inventory control, and business websites.</span>
            </li>
            <li className="flex gap-3">
              <span className="text-primary mt-1">▹</span>
              <span>Built scalable RESTful APIs, implemented secure authentication using JWT and bcrypt.js, and managed protected routes in production systems.</span>
            </li>
            <li className="flex gap-3">
              <span className="text-primary mt-1">▹</span>
              <span>Collaborated with UI/UX designers to build responsive, user-friendly interfaces using React and Tailwind CSS.</span>
            </li>
            <li className="flex gap-3">
              <span className="text-primary mt-1">▹</span>
              <span>Managed both frontend and backend deployments using Render and Vercel, ensuring seamless CI/CD and efficient performance.</span>
            </li>
            <li className="flex gap-3">
              <span className="text-primary mt-1">▹</span>
              <span>Worked closely with educators and businesses to digitize processes like QR-based food distribution and product inventory systems.</span>
            </li>
            <li className="flex gap-3">
              <span className="text-primary mt-1">▹</span>
              <span>Continuously learning and building real-world projects that solve local and institutional problems using modern web technologies.</span>
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
};

export default Experience;
