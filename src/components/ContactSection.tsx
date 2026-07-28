'use client';
import { forwardRef, useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faGithub, faInstagram, faLinkedin, faXTwitter } from "@fortawesome/free-brands-svg-icons";

const ContactSection = forwardRef<HTMLDivElement>(function ContactSection(props, ref) {
  const [submitted, setSubmitted] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText("nabeelmuhammad1209@gmail.com");
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 4000);
  };

  return (
    <section ref={ref} className="w-full max-w-5xl px-6 py-12 scroll-mt-24">
      <div className="glass-card p-8 md:p-12 rounded-3xl grid grid-cols-1 md:grid-cols-2 gap-10">
        {/* Left Side: Contact Info & Status */}
        <div className="flex flex-col justify-between gap-8">
          <div>
            {/* Status Pill */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-zinc-400/10 bg-zinc-400/10 text-zinc-200 text-xs font-inter font-medium mb-6">
              Available for opportunities & projects
            </div>

            <h2 className="font-sora font-bold text-3xl md:text-4xl text-white mb-3">
              Let&apos;s Work Together
            </h2>
            <p className="font-inter text-zinc-400 text-sm md:text-base leading-relaxed mb-6">
              Have a project, internship opportunity, or collaboration in mind? Feel free to reach out directly via email or social platforms.
            </p>

            {/* Email Copy Pill Button */}
            <div className="mb-6">
              <button
                onClick={handleCopyEmail}
                className="w-full sm:w-auto inline-flex items-center justify-between gap-3 px-4 py-3 rounded-2xl bg-zinc-900/90 border border-white/10 hover:border-white/30 text-zinc-200 text-xs md:text-sm font-inter transition-all group"
              >
                <div className="flex items-center gap-2.5">
                  <svg className="w-4 h-4 text-zinc-400 group-hover:text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                  <span>nabeelmuhammad1209@gmail.com</span>
                </div>
                <span 
                  className="p-1.5 rounded-xl bg-zinc-800 text-zinc-300 group-hover:text-white group-hover:bg-zinc-700 transition-all flex items-center justify-center" 
                  title={copied ? "Copied!" : "Copy Email"}
                >
                  {copied ? (
                    <svg className="w-4 h-4 text-emerald-400 animate-in fade-in zoom-in duration-200" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  ) : (
                    <svg className="w-4 h-4 text-zinc-400 group-hover:text-white transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
                    </svg>
                  )}
                </span>
              </button>
            </div>
          </div>

          {/* Social Links */}
          <div>
            <span className="block text-xs font-inter text-zinc-400 font-medium uppercase tracking-wider mb-3">
              Connect via socials
            </span>
            <div className="flex items-center gap-4 text-zinc-300 text-2xl">
              <a href="https://www.linkedin.com/in/nabeelmuhammad12/" target="_blank" rel="noopener noreferrer" className="hover:text-white hover:scale-110 transition-all">
                <FontAwesomeIcon icon={faLinkedin} />
              </a>
              <a href="https://github.com/nabeel1209" target="_blank" rel="noopener noreferrer" className="hover:text-white hover:scale-110 transition-all">
                <FontAwesomeIcon icon={faGithub} />
              </a>
              <a href="https://www.instagram.com/nblmhd__/" target="_blank" rel="noopener noreferrer" className="hover:text-white hover:scale-110 transition-all">
                <FontAwesomeIcon icon={faInstagram} />
              </a>
              <a href="https://x.com/addictedtomath" target="_blank" rel="noopener noreferrer" className="hover:text-white hover:scale-110 transition-all">
                <FontAwesomeIcon icon={faXTwitter} />
              </a>
            </div>
          </div>
        </div>

        {/* Right Side: Message Form */}
        <div>
          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            <div>
              <label className="block text-xs font-inter text-zinc-300 mb-1.5">Your Name</label>
              <input 
                type="text" 
                required 
                placeholder="John Doe"
                className="w-full px-4 py-3 rounded-xl bg-zinc-900/80 border border-white/10 focus:border-white/40 focus:outline-none text-sm text-white placeholder:text-zinc-600 transition-colors"
              />
            </div>

            <div>
              <label className="block text-xs font-inter text-zinc-300 mb-1.5">Email Address</label>
              <input 
                type="email" 
                required 
                placeholder="john@example.com"
                className="w-full px-4 py-3 rounded-xl bg-zinc-900/80 border border-white/10 focus:border-white/40 focus:outline-none text-sm text-white placeholder:text-zinc-600 transition-colors"
              />
            </div>

            <div>
              <label className="block text-xs font-inter text-zinc-300 mb-1.5">Message</label>
              <textarea 
                rows={4} 
                required 
                placeholder="Tell me about your project or opportunity..."
                className="w-full px-4 py-3 rounded-xl bg-zinc-900/80 border border-white/10 focus:border-white/40 focus:outline-none text-sm text-white placeholder:text-zinc-600 transition-colors resize-none"
              ></textarea>
            </div>

            <button 
              type="submit" 
              className="mt-2 w-full py-3.5 rounded-xl bg-white text-zinc-950 font-sora font-semibold text-sm hover:bg-zinc-200 transition-all hover:scale-[1.01] active:scale-[0.99] shadow-md flex items-center justify-center gap-2"
            >
              {submitted ? "Message Sent!" : "Send Message"}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
});

export default ContactSection;
