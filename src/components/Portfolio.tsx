import { useState } from "react";
import { motion } from "motion/react";
import { Mail, Phone, MapPin, Globe, Cpu, Image as ImageIcon, Video, Code, Brain } from "lucide-react";

export const Navbar = () => {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 flex justify-between items-center px-6 md:px-12 py-8 md:py-10 border-b border-white/10 bg-bg-dark/80 backdrop-blur-sm">
      <div className="text-[10px] md:text-xs font-bold tracking-[0.4em] uppercase text-white/80">
        Essa Gulzar — 2026
      </div>
      <div className="flex gap-4 md:gap-8 text-[10px] md:text-[11px] uppercase tracking-widest font-medium text-white/50">
        <a href="#about" className="hover:text-white transition-colors cursor-pointer">01. Profile</a>
        <a href="#skills" className="hover:text-white transition-colors cursor-pointer">02. Skills</a>
        <a href="#projects" className="hover:text-white transition-colors cursor-pointer">03. Work</a>
        <a href="#contact" className="hover:text-white transition-colors cursor-pointer">04. Contact</a>
      </div>
    </nav>
  );
};

export const Hero = () => {
  return (
    <section className="relative min-h-screen flex flex-col pt-40 md:pt-48 px-6 md:px-12 overflow-hidden">
      {/* Background Accents */}
      <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-brand-primary rounded-full filter blur-[120px] opacity-10 -mr-40 -mt-40" />
      <div className="absolute bottom-0 left-0 w-[300px] h-[300px] bg-brand-secondary rounded-full filter blur-[100px] opacity-5 -ml-20 -mb-20" />

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="max-w-7xl w-full z-10"
      >
        <div className="flex flex-col mb-12 md:mb-16">
          <h1 className="text-[70px] sm:text-[100px] md:text-[160px] leading-[0.85] font-black tracking-tighter uppercase mb-8">
            Essa<br />Gulzar
          </h1>
          <div className="flex items-center gap-6">
            <div className="h-[1px] w-12 md:w-20 bg-brand-primary" />
            <p className="text-xl md:text-2xl font-light text-white/70 max-w-xl leading-relaxed">
              High School Student & AI Pioneer based in <span className="text-white font-medium">Lahore, Pakistan</span>. Crafting the future with Python and Machine Learning.
            </p>
          </div>
        </div>

        <div className="flex flex-wrap gap-8 mt-auto pt-12 md:pt-24">
          <div className="flex flex-col">
            <span className="section-label">Education</span>
            <p className="text-lg font-medium leading-tight">High School Student<br /><span className="text-sm text-white/40 normal-case font-normal italic">Focusing on Computer Science & AI</span></p>
          </div>
          <div className="flex flex-col ml-0 md:ml-20">
            <span className="section-label">Status</span>
            <p className="text-lg font-medium leading-tight">Available<br /><span className="text-sm text-white/40 normal-case font-normal italic">For remote collaboration</span></p>
          </div>
        </div>
      </motion.div>
    </section>
  );
};

export const Skills = () => {
  const skills = [
    { title: "Python Programming", desc: "Crafting efficient logic and building modular scripts for automation." },
    { title: "AI Generation", desc: "Expertise in AI-based video and image synthesis across multiple platforms." },
    { title: "Machine Learning", desc: "Classification systems for text and image data sets using standard frameworks." },
    { title: "Model Integration", desc: "Fusing disparate AI models into cohesive, functional software solutions." },
  ];

  return (
    <section id="skills" className="py-24 px-6 md:px-12 border-t border-white/10">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row gap-16">
        <div className="md:w-1/3">
          <h2 className="text-4xl md:text-5xl font-black uppercase tracking-tighter mb-4">Expertise</h2>
          <p className="text-white/40 max-w-xs text-sm normal-case leading-relaxed">
            A specialized toolkit focused on the intersection of generative AI and classical software engineering.
          </p>
        </div>
        
        <div className="md:w-2/3 grid grid-cols-1 sm:grid-cols-2 gap-x-12 gap-y-16">
          {skills.map((skill, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="group"
            >
              <span className="mono-num">0{index + 1}</span>
              <h3 className="text-xl md:text-2xl font-bold mb-3 uppercase tracking-tight group-hover:text-brand-primary transition-colors">{skill.title}</h3>
              <p className="text-sm text-white/50 leading-relaxed normal-case">{skill.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export const About = () => {
  return (
    <section id="about" className="py-24 px-6 md:px-12 border-t border-white/10 bg-white/[0.01]">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
        <div className="lg:col-span-5">
           <span className="section-label">01. Profile</span>
           <h2 className="text-4xl md:text-6xl font-black uppercase tracking-tighter mb-8 leading-[0.9]">Driven by<br />Intent.</h2>
        </div>
        
        <div className="lg:col-span-7 space-y-8 text-lg font-light text-white/70 leading-relaxed normal-case">
          <p>
            I'm a technology explorer currently completing my <span className="text-white font-medium">high school education</span> while deep-diving into the world of artificial intelligence. Based in <span className="text-white font-medium">Lahore, Pakistan</span>, I am bridging the gap between being a student and a professional tech creator.
          </p>
          <p>
            My journey in tech is fueled by a passion for automation and the creative possibilities of generative AI. I specialize in taking raw AI models and crafting them into meaningful applications. Whether it's complex machine learning classification or the artistic direction of AI-generated media, I approach every project with technical rigor and a clean aesthetic.
          </p>
          <div className="pt-8 flex gap-12 border-t border-white/10">
            <div>
              <span className="section-label">Languages</span>
              <div className="flex gap-3">
                <span className="px-3 py-1 border border-white/20 text-[11px] uppercase tracking-widest text-white/80">English</span>
                <span className="px-3 py-1 border border-white/20 text-[11px] uppercase tracking-widest text-white/80">Urdu</span>
              </div>
            </div>
            <div>
              <span className="section-label">Location</span>
              <p className="font-bold text-sm uppercase tracking-widest">Lahore, PK / Remote</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export const Contact = () => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    const formData = new FormData(e.currentTarget);
    formData.append("access_key", "8ea4b6fe-8779-438e-8425-e434efad447b");

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formData
      });

      if (response.ok) {
        setSubmitted(true);
      } else {
        console.error("Submission failed");
      }
    } catch (error) {
      console.error("Error:", error);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="py-24 px-6 md:px-12 border-t border-white/10">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-start gap-16">
        <div className="w-full md:w-1/2">
          <span className="section-label">Contact</span>
          <h2 className="text-5xl md:text-[90px] font-black uppercase tracking-tighter leading-none mb-12">Let's<br />Talk.</h2>
          
          <div className="flex flex-col gap-12">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-16 gap-y-12">
              <div className="flex flex-col">
                <span className="text-[10px] uppercase tracking-widest font-black block mb-2 opacity-40">Email Me</span>
                <a href="mailto:essagulzar01@gmail.com" className="text-xl md:text-2xl font-bold hover:text-brand-primary transition-colors break-all">essagulzar01@gmail.com</a>
              </div>
              <div className="flex flex-col">
                <span className="text-[10px] uppercase tracking-widest font-black block mb-2 opacity-40">Direct</span>
                <a href="tel:03123456789" className="text-xl md:text-2xl font-bold hover:text-brand-primary transition-colors break-all">0312-345-6789</a>
              </div>
            </div>
          </div>
        </div>

        <div className="w-full md:w-1/2">
          {submitted ? (
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="p-12 border border-white/10 text-center flex flex-col items-center justify-center bg-white/[0.02]"
            >
              <div className="w-16 h-16 rounded-full bg-brand-primary/20 flex items-center justify-center text-brand-primary mb-6">
                <Mail className="w-8 h-8" />
              </div>
              <h3 className="text-3xl font-black uppercase tracking-tighter mb-4">Message Sent</h3>
              <p className="text-white/50 normal-case">Thank you for reaching out. I'll get back to you shortly.</p>
              <button 
                onClick={() => setSubmitted(false)}
                className="mt-8 text-xs font-bold uppercase tracking-widest border-b border-white/30 hover:border-white transition-all pb-1"
              >
                Send Another
              </button>
            </motion.div>
          ) : (
            <form onSubmit={handleSubmit} className="flex flex-col gap-6">
              <span className="section-label mb-0">Inquiry Form</span>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="flex flex-col gap-2">
                  <label className="text-[10px] uppercase tracking-widest font-bold text-white/40">Name</label>
                  <input 
                    required
                    name="name"
                    type="text" 
                    placeholder="Your Full Name"
                    className="bg-white/[0.03] border border-white/10 p-4 font-light text-sm focus:outline-none focus:border-brand-primary transition-colors hover:border-white/20 normal-case"
                  />
                </div>
                <div className="flex flex-col gap-2">
                  <label className="text-[10px] uppercase tracking-widest font-bold text-white/40">Email</label>
                  <input 
                    required
                    name="email"
                    type="email" 
                    placeholder="Your Email Address"
                    className="bg-white/[0.03] border border-white/10 p-4 font-light text-sm focus:outline-none focus:border-brand-primary transition-colors hover:border-white/20 normal-case"
                  />
                </div>
              </div>
              <div className="flex flex-col gap-2">
                <label className="text-[10px] uppercase tracking-widest font-bold text-white/40">Message</label>
                <textarea 
                  required
                  name="message"
                  rows={6}
                  placeholder="Tell me about your project or inquiry"
                  className="bg-white/[0.03] border border-white/10 p-4 font-light text-sm focus:outline-none focus:border-brand-primary transition-colors hover:border-white/20 normal-case resize-none"
                />
              </div>
              <button 
                disabled={isSubmitting}
                type="submit"
                className="w-full bg-white text-black py-5 font-black uppercase tracking-[0.2em] text-xs hover:bg-brand-primary hover:text-white transition-all flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed group"
              >
                {isSubmitting ? "Sending..." : "Send Inquiry"}
                <Code className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity" />
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
};

export const Footer = () => {
  return (
    <footer className="px-6 md:px-12 py-10 bg-white text-black flex flex-col md:flex-row justify-between items-center gap-6">
      <div className="flex flex-wrap justify-center md:justify-start gap-8 md:gap-16">
        <div>
          <span className="text-[9px] uppercase tracking-widest font-black block mb-1 opacity-40">Profession</span>
          <span className="text-sm font-bold">AI Developer</span>
        </div>
        <div>
          <span className="text-[9px] uppercase tracking-widest font-black block mb-1 opacity-40">Base</span>
          <span className="text-sm font-bold">Lahore, Pakistan</span>
        </div>
        <div>
          <span className="text-[9px] uppercase tracking-widest font-black block mb-1 opacity-40">Status</span>
          <span className="text-sm font-bold">Available for remote work</span>
        </div>
      </div>
      <p className="text-[10px] font-black uppercase tracking-[0.3em] opacity-30">
        © 2026 E. Gulzar
      </p>
    </footer>
  );
};
