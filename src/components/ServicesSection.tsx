import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Camera, Share2, BarChart3, Video, Globe } from "lucide-react";

const services = [
  {
    icon: Camera,
    title: "Content Creation",
    desc: "Eye-catching photos, reels, and graphics that stop the scroll and tell your brand's story.",
    highlighted: true,
  },
  {
    icon: Share2,
    title: "Social Media Handling",
    desc: "End-to-end social media management — posting, engagement, analytics, and community growth. Includes planning around product photoshoots and video shoots to keep your feed fresh.",
    highlighted: true,
  },
  {
    icon: BarChart3,
    title: "Content Strategy",
    desc: "Data-driven content plans designed to grow your audience and boost engagement consistently.",
    highlighted: true,
  },
  {
    icon: Camera,
    title: "Product Photoshoot & Video Shoot",
    desc: "High-quality product photography and videography to showcase your offerings in the best light — perfect for catalogs, ads, and e‑commerce.",
    highlighted: false,
  },
  {
    icon: Video,
    title: "Video Editing",
    desc: "Professional editing for reels, YouTube videos, and promotional content that captivates viewers.",
    highlighted: false,
  },
  {
    icon: Video,
    title: "Wedding Reel Creation",
    desc: "Cinematic reels and highlight videos for weddings that capture emotion and story.",
    highlighted: false,
  },
  {
    icon: Globe,
    title: "Website Development",
    desc: "Clean, modern, responsive websites that give your brand a professional digital presence.",
    highlighted: false,
  },
];

const ServicesSection = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="services" className="section-padding bg-card/30" ref={ref}>
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="text-primary font-heading text-sm font-medium tracking-widest uppercase mb-3">What I Do</p>
          <h2 className="font-heading text-3xl lg:text-4xl font-bold">
            Services that <span className="gradient-text">drive growth</span>
          </h2>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((s, i) => (
            <motion.div
              key={s.title}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className={`group relative p-6 rounded-2xl card-glow glow-border transition-all duration-300 hover:-translate-y-1 ${
                s.highlighted ? "border-primary/20" : ""
              }`}
            >
              {s.highlighted && (
                <div className="absolute top-3 right-3 text-[10px] font-heading font-semibold text-primary bg-primary/10 px-2 py-0.5 rounded-full">
                  Core
                </div>
              )}
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                <s.icon size={22} className="text-primary" />
              </div>
              <h3 className="font-heading text-lg font-semibold mb-2">{s.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{s.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
