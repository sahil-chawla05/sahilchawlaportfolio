import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Sparkles } from "lucide-react";

const education = [
  {
    title: "High School (St. Mary's School)",
    text: "High school from St. Mary's School in commerce background.",
  },
  {
    title: "Bachelor's (GLS University)",
    text: "B.Com from GLS University.",
  },
  {
    title: "Post Graduation (GLS University)",
    text: "PGDCA (Post Graduation Diploma in Computer Application) from GLS University.",
  },
  {
    title: "Master's (Gujarat University)",
    text: "MSc IT (Mobile App and UI Development) from Gujarat University.",
  },
  {
    title: "Continuous Learning",
    text: "I keep up with new trends, platforms, and techniques through online courses and hands‑on practice, ensuring my work stays fresh and effective.",
  },
];

const EducationSection = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="education" className="section-padding" ref={ref}>
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="text-primary font-heading text-sm font-medium tracking-widest uppercase mb-3">Education &amp; Qualifications</p>
          <h2 className="font-heading text-3xl lg:text-4xl font-bold">
            My <span className="gradient-text">learning path</span>
          </h2>
        </motion.div>

        <div className="space-y-8">
          {education.map((step, i) => (
            <motion.div
              key={step.title}
              initial={{ opacity: 0, x: -30 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.15 }}
              className="flex gap-5"
            >
              <div className="flex flex-col items-center">
                <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                  <Sparkles size={16} className="text-primary" />
                </div>
                {i < education.length - 1 && <div className="w-px flex-1 bg-border mt-2" />}
              </div>
              <div className="pb-8">
                <h3 className="font-heading text-lg font-semibold mb-2">{step.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{step.text}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default EducationSection;
