import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import aboutImg from "@/assets/sahil-about.jpg";

const AboutSection = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="about" className="section-padding" ref={ref}>
      <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="relative"
        >
          <div className="absolute -inset-4 rounded-2xl bg-primary/5 blur-xl" />
          <img
            src={aboutImg}
            alt="Sahil working on content"
            className="relative w-full rounded-2xl object-cover aspect-square border border-border"
            loading="lazy"
          />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 50 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.2 }}
        >
          <p className="text-primary font-heading text-sm font-medium tracking-widest uppercase mb-3">About Me</p>
          <h2 className="font-heading text-3xl lg:text-4xl font-bold mb-6">
            Crafting stories that <span className="gradient-text">brands remember</span>
          </h2>
          <div className="space-y-4 text-secondary-foreground leading-relaxed">
            <p>
              I'm Sahil Chawla — a digital creator who turns brands into stories people care about.
              From crafting scroll-stopping content to managing full-scale social media strategies,
              I live at the intersection of creativity and growth.
            </p>
            <p>
              With hands-on experience in content creation, social media management, and video editing,
              I help businesses connect with their audience in meaningful ways. I also build clean,
              modern websites that complete the digital experience.
            </p>
            <p>
              My mission is simple: help your brand stand out, engage authentically, and grow consistently.
            </p>
          </div>

          <div className="mt-8 grid grid-cols-2 sm:grid-cols-4 gap-4">
            {[
              { num: "15+", label: "Projects" },
              { num: "10+", label: "Clients" },
              { num: "100K+", label: "Reach Generated" },
              { num: "2+", label: "Years Exp." },
            ].map((stat) => (
              <div key={stat.label} className="text-center p-3 rounded-xl card-glow glow-border transition-all duration-300">
                <div className="font-heading text-2xl font-bold gradient-text">{stat.num}</div>
                <div className="text-xs text-muted-foreground mt-1">{stat.label}</div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default AboutSection;
