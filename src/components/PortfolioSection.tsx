import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Instagram, Film, Share2, Globe } from "lucide-react";

const projects = [
  {
    icon: Instagram,
    title: "Instagram Content Creation",
    desc: "Created engaging feed posts, carousels, and stories for lifestyle, travel and food brands.",
    tag: "Content",
  },
  {
    icon: Film,
    title: "Reels & Video Editing",
    desc: "Edited high-engagement reels with trending audio, transitions, and dynamic pacing.",
    tag: "Video",
  },
  {
    icon: Share2,
    title: "Brand Social Media Management",
    desc: "Managed accounts from strategy to execution — scheduling, analytics, and community engagement.",
    tag: "Social Media",
  },
  {
    icon: Globe,
    title: "Website Development Projects",
    desc: "Built modern, responsive websites for small businesses and personal brands.",
    tag: "Web Dev",
  },
];

const PortfolioSection = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="portfolio" className="section-padding bg-card/30" ref={ref}>
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="text-primary font-heading text-sm font-medium tracking-widest uppercase mb-3">Portfolio</p>
          <h2 className="font-heading text-3xl lg:text-4xl font-bold">
            Work that <span className="gradient-text">speaks for itself</span>
          </h2>
        </motion.div>

        <div className="grid sm:grid-cols-2 gap-6">
          {projects.map((p, i) => (
            <motion.div
              key={p.title}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="group relative overflow-hidden rounded-2xl card-glow glow-border transition-all duration-300 hover:-translate-y-1"
            >
              <div className="p-8">
                <div className="flex items-center justify-between mb-6">
                  <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                    <p.icon size={26} className="text-primary" />
                  </div>
                  <span className="text-[11px] font-heading font-semibold text-primary bg-primary/10 px-3 py-1 rounded-full">
                    {p.tag}
                  </span>
                </div>
                <h3 className="font-heading text-xl font-semibold mb-3">{p.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{p.desc}</p>
              </div>
              {/* Hover gradient overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PortfolioSection;
