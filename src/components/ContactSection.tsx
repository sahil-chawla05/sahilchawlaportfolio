import { motion, useInView } from "framer-motion";
import { useRef, useState, useEffect } from "react";
import { Send, Instagram, Mail, Phone } from "lucide-react"; // keep icons
import SCLogo from "../assets/SC-Logo.png";


const ContactSection = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  // pull the Web3Forms API key from env. Vite exposes vars prefixed with VITE_ via import.meta.env
  const WEB3FORMS_KEY = import.meta.env.VITE_WEB3FORMS_KEY as string;
  if (!WEB3FORMS_KEY) {
    console.warn("Web3Forms API key is missing; make sure VITE_WEB3FORMS_KEY is set in your .env file");
  }

  // submission state for animations / messages
  type Status = "idle" | "sending" | "success" | "cooldown" | "error";
  const [status, setStatus] = useState<Status>("idle");
  const [statusMsg, setStatusMsg] = useState("");

  // we no longer enforce a daily limit; just 2 sends per 5‑minute window
  const COOLDOWN_MS = 5 * 60 * 1000;

  interface StorageData {
    count: number;
    first: number;
  }

  const readStorage = (): StorageData => {
    try {
      return JSON.parse(localStorage.getItem("contactSp") || "{}") || {};
    } catch {
      return {} as StorageData;
    }
  };
  const writeStorage = (d: StorageData) => {
    localStorage.setItem("contactSp", JSON.stringify(d));
  };

  // reset status after showing message (except while sending)
  useEffect(() => {
    if (status !== "idle" && status !== "sending") {
      const t = setTimeout(() => setStatus("idle"), 5000);
      return () => clearTimeout(t);
    }
  }, [status]);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (status === "sending") return; // avoid duplicate clicks

    // indicate sending so user gets instant feedback
    setStatus("sending");
    setStatusMsg("Sending...");

    // spam check: allow up to 2 submissions within a 5‑minute window, then cooldown
    const now = Date.now();
    let data = readStorage();

    // if window expired, start fresh
    if (!data.first || now - data.first > COOLDOWN_MS) {
      data = { count: 0, first: now } as StorageData;
    }

    if (data.count >= 2) {
      setStatus("cooldown");
      setStatusMsg("You are on cooldown. Try again after 5 minutes.");
      return;
    }

    // passed checks, submit
    const formData = new FormData(e.currentTarget);
    // clear the form after gathering values so the user sees fields vanish but values are kept
    e.currentTarget.reset();
    // use the key from the environment rather than hard‑coding it
    formData.append("access_key", WEB3FORMS_KEY || "");
    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formData,
      });

      const statusCode = response.status;
      const result = await response.json();
      console.log("web3forms response", statusCode, result);

      if (result.success) {
        setStatus("success");
        setStatusMsg("Message sent successfully.");
        // update storage
        data.count = (data.count || 0) + 1;
        if (!data.first) data.first = now;
        writeStorage(data);
      } else {
        // service returned failure; show error
        setStatus("error");
        setStatusMsg("Error sending message. Please try again later.");
      }
    } catch (err) {
      console.error("submit error", err);
      setStatus("error");
      setStatusMsg("Network error, check your connection.");
    }
  };

  return (
    <section id="contact" className="section-padding bg-card/30" ref={ref}>
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <img src={SCLogo} alt="SC Logo" className="mx-auto mb-6 h-16 w-auto" />
          <p className="text-primary font-heading text-sm font-medium tracking-widest uppercase mb-3">Get In Touch</p>
          <h2 className="font-heading text-3xl lg:text-4xl font-bold mb-4">
            Let's grow your brand <span className="gradient-text">together</span>
          </h2>
          <p className="text-muted-foreground max-w-md mx-auto">
            Have a project in mind? Let's talk about how I can help your brand stand out.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Form */}
          <motion.form
            onSubmit={handleSubmit}
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="space-y-5"
          >
            <div>
              <input
                type="text"
                name="name"
                placeholder="Your Name"
                required
                maxLength={60}
                pattern="[A-Za-z ]+"
                title="Only letters and spaces, max 60 characters"
                className="w-full px-4 py-3 rounded-xl bg-secondary border border-border text-foreground placeholder:text-muted-foreground text-sm focus:outline-none focus:border-primary/40 transition-colors"
              />
            </div>
            <div>
              <input
                type="email"
                name="email"
                placeholder="Your Email"
                required
                className="w-full px-4 py-3 rounded-xl bg-secondary border border-border text-foreground placeholder:text-muted-foreground text-sm focus:outline-none focus:border-primary/40 transition-colors"
              />
            </div>
            <div>
              <textarea
                name="message"
                placeholder="Your Message"
                rows={5}
                required
                onInput={(e) => {
                  const ta = e.currentTarget as HTMLTextAreaElement;
                  const words = ta.value.trim().split(/\s+/).filter(Boolean);
                  if (words.length > 300) {
                    ta.value = words.slice(0, 300).join(" ");
                  }
                }}
                className="w-full px-4 py-3 rounded-xl bg-secondary border border-border text-foreground placeholder:text-muted-foreground text-sm focus:outline-none focus:border-primary/40 transition-colors resize-none"
              />
              <p className="text-xs text-muted-foreground mt-1">
                Max 300 words
              </p>
            </div>
            {/* honeypot field for bot detection; should remain hidden and always empty */}
            <input
              type="text"
              name="botcheck"
              tabIndex={-1}
              autoComplete="off"
              className="hidden"
            />
            <button
              type="submit"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-primary text-primary-foreground font-heading font-semibold text-sm hover:opacity-90 transition-opacity"
            >
              <Send size={16} />
              Send Message
            </button>

            {/* status/animation message */}
            {status !== "idle" && (
              <motion.p
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3 }}
                className={`mt-4 text-sm font-medium ${
                  status === "success" ? "text-green-500" : "text-yellow-500"
                }`}
              >
                {status === "sending" ? "Sending..." : statusMsg}
              </motion.p>
            )}
          </motion.form>

          {/* Contact info */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex flex-col justify-center space-y-6 -mt-4"
          >
            {[
              { icon: Mail, label: "sahilchawlasc303@gmail.com", href: "mailto:sahilchawlasc303@gmail.com" },
              { icon: Instagram, label: "@sahil_chawla", href: "https://instagram.com/whereis_sahil" },
              // { icon: Phone, label: "WhatsApp", href: "https://wa.me/919999999999" },
            ].map((item) => (
              <a
                key={item.label}
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 p-4 rounded-xl card-glow glow-border transition-all duration-300 hover:-translate-y-0.5 group"
              >
                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                  <item.icon size={18} className="text-primary" />
                </div>
                <span className="text-sm text-secondary-foreground font-medium">{item.label}</span>
              </a>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
