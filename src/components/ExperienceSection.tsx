import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const experiences = [
  {
    client: "WCCS Project",
    type: "Static Website Development",
    desc: "Worked on the WCCS project to build a static website showcasing their services and portfolio.",
  },
  {
    client: "Influnex Studio",
    type: "Dynamic Website Development",
    desc: "Collaborated with Influnex Studio to create a dynamic, interactive site using modern web technologies.",
  },
  {
    client: "Freelance Video Editing",
    type: "Video Editing & Event Support",
    desc: "Provided video editing services and supported an event management company as a freelancer.",
  },
  {
    client: "Event Management Social",
    type: "Social Media Management",
    desc: "Handled social media for an event management company on a freelance basis, driving engagement and visibility.",
  },
];

const ExperienceSection = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="experience" className="section-padding" ref={ref}>
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="text-primary font-heading text-sm font-medium tracking-widest uppercase mb-3">Experience</p>
          <h2 className="font-heading text-3xl lg:text-4xl font-bold">
            Clients I've <span className="gradient-text">worked with</span>
          </h2>
        </motion.div>

        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-4 lg:left-1/2 top-0 bottom-0 w-px bg-border" />

          <div className="space-y-12">
            {experiences.map((exp, i) => (
              <motion.div
                key={exp.client}
                initial={{ opacity: 0, x: i % 2 === 0 ? -30 : 30 }}
                animate={inView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.5, delay: i * 0.15 }}
                className={`relative flex items-start gap-8 ${
                  i % 2 === 0 ? "lg:flex-row" : "lg:flex-row-reverse"
                }`}
              >
                {/* Dot */}
                <div className="absolute left-4 lg:left-1/2 w-3 h-3 rounded-full bg-primary -translate-x-1/2 mt-2 z-10" />

                <div className={`ml-12 lg:ml-0 lg:w-1/2 ${i % 2 === 0 ? "lg:pr-12 lg:text-right" : "lg:pl-12"}`}>
                  <div className="p-5 rounded-xl card-glow glow-border transition-all duration-300 hover:-translate-y-1">
                    <span className="text-xs text-primary font-heading font-medium">{exp.type}</span>
                    <h3 className="font-heading text-lg font-semibold mt-1">{exp.client}</h3>
                    <p className="text-sm text-muted-foreground mt-2 leading-relaxed">{exp.desc}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ExperienceSection;
