// src/app/page.tsx

import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "AI Automation – Smart Solutions",
  description: "Next-generation AI-powered automation for modern businesses",
};

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-950 via-slate-900 to-black text-gray-100">
      {/* Navbar */}
      <nav className="sticky top-0 z-50 bg-slate-900/80 backdrop-blur-md border-b border-indigo-500/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="text-2xl font-bold bg-gradient-to-r from-indigo-400 to-purple-500 bg-clip-text text-transparent">
              AI Automation
            </div>

            {/* Desktop Nav */}
            <div className="hidden md:flex space-x-1">
              {["Home", "About", "Services", "Skills", "Contact"].map((item) => (
                <a
                  key={item}
                  href={`#${item.toLowerCase()}`}
                  className="px-4 py-2 rounded-lg text-sm font-medium text-gray-300 hover:text-white hover:bg-indigo-500/10 transition"
                >
                  {item}
                </a>
              ))}
            </div>

            {/* Mobile hamburger (placeholder - you can make it functional later) */}
            <div className="md:hidden">
              <button className="text-gray-300 hover:text-white">
                <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </nav>

      <main>
        {/* Hero */}
        <section
          id="home"
          className="relative pt-24 pb-32 px-6 text-center overflow-hidden"
        >
          <div className="absolute inset-0 z-0">
            <img
              src="https://images.unsplash.com/photo-1677442136019-21780ecad995?w=1600&auto=format&fit=crop&q=80"
              alt="AI futuristic background"
              className="w-full h-full object-cover opacity-20"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-slate-950/70 via-slate-950/80 to-slate-950"></div>
          </div>

          <div className="relative z-10 max-w-5xl mx-auto">
            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold mb-8 bg-gradient-to-r from-indigo-400 via-purple-500 to-pink-400 bg-clip-text text-transparent leading-tight">
              Future-Proof Your Business
              <br />
              with AI Automation
            </h1>

            <p className="text-xl md:text-2xl text-gray-300 max-w-3xl mx-auto mb-10">
              Save time • Reduce costs • Scale faster
              <br />
              Intelligent automation powered by modern AI
            </p>

            <div className="flex flex-wrap justify-center gap-5">
              <a
                href="#services"
                className="px-8 py-4 bg-indigo-600 hover:bg-indigo-700 rounded-lg font-semibold text-lg transition shadow-lg shadow-indigo-500/20"
              >
                See Services
              </a>
              <a
                href="#contact"
                className="px-8 py-4 border border-indigo-500 text-indigo-400 hover:bg-indigo-500/10 rounded-lg font-semibold text-lg transition"
              >
                Get in Touch
              </a>
            </div>
          </div>
        </section>

        {/* About */}
        <section id="about" className="py-20 px-6 bg-slate-900/40">
          <div className="max-w-5xl mx-auto">
            <h2 className="text-4xl md:text-5xl font-bold mb-10 text-center text-indigo-300">
              Who We Are
            </h2>

            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div className="prose prose-invert prose-lg">
                <p>
                  We help businesses become more efficient and competitive by implementing intelligent automation solutions powered by the latest AI technologies.
                </p>
                <p>
                  Our goal is simple: <strong>remove boring repetitive work</strong>, let humans focus on creative and strategic tasks, and give companies a real competitive advantage.
                </p>
              </div>

              <div className="rounded-xl overflow-hidden border border-slate-700 shadow-2xl shadow-indigo-900/20">
                <img
                  src="ai.jpg"
                  alt="Team working on futuristic dashboard"
                  className="w-full h-auto object-cover"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Services */}
        <section id="services" className="py-20 px-6">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-4xl md:text-5xl font-bold mb-12 text-center text-indigo-300">
              Our AI Services
            </h2>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-7">
              {[
                {
                  title: "Intelligent Document Processing",
                  desc: "Extract, classify and understand documents automatically",
                  img: "dee.jpg",
                },
                {
                  title: "Chatbots & Voice Agents",
                  desc: "24/7 customer support with natural conversations",
                  img: "voice.jpg",
                },
                {
                  title: "Workflow & RPA Automation",
                  desc: "Automate repetitive business processes end-to-end",
                  img: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=800&auto=format&fit=crop&q=80",
                },
                {
                  title: "Predictive Analytics",
                  desc: "Forecast trends, demand, churn and more",
                  img: "ana.jpg",
                },
                {
                  title: "Data Extraction & Enrichment",
                  desc: "Turn unstructured data into clean, usable information",
                  img: "https://images.unsplash.com/photo-1517430816045-df4b7de11d1d?w=800&auto=format&fit=crop&q=80",
                },
                {
                  title: "Custom AI Agents",
                  desc: "Tailor-made autonomous agents for your unique needs",
                  img: "https://images.unsplash.com/photo-1620712943543-bcc4688e7485?w=800&auto=format&fit=crop&q=80",
                },
              ].map((item, i) => (
                <div
                  key={i}
                  className="group bg-slate-800/50 border border-slate-700 rounded-xl overflow-hidden hover:border-indigo-500/60 transition-all duration-300 hover:shadow-xl hover:shadow-indigo-500/10"
                >
                  <div className="h-48 overflow-hidden">
                    <img
                      src={item.img}
                      alt={item.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                  <div className="p-6">
                    <h3 className="text-xl font-semibold mb-3 text-indigo-300">
                      {item.title}
                    </h3>
                    <p className="text-gray-400">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Skills */}
        <section id="skills" className="py-20 px-6 bg-slate-900/40">
          <div className="max-w-5xl mx-auto">
            <h2 className="text-4xl md:text-5xl font-bold mb-12 text-center text-indigo-300">
              Core Technologies & Skills
            </h2>

            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-5 text-center">
              {[
                "Next.js", "TypeScript", "Tailwind CSS", "Python", "LangChain",
                "LLM APIs", "RAG Systems", "Vector DBs", "n8n / Make", "Zapier",
                "FastAPI", "Docker"
              ].map((skill) => (
                <div
                  key={skill}
                  className="py-5 px-4 bg-slate-800/60 rounded-lg border border-slate-700 text-gray-200 font-medium hover:bg-indigo-950/40 hover:border-indigo-600/40 transition"
                >
                  {skill}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Contact */}
        <section id="contact" className="py-20 px-6">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-4xl md:text-5xl font-bold mb-8 text-indigo-300">
              Let's Build Something Smart Together
            </h2>
            <p className="text-xl text-gray-300 mb-10">
              Ready to automate your business processes with AI?
            </p>

            <div className="flex flex-col sm:flex-row justify-center gap-6">
              <a
                href="mailto:hello@aiautomation.com"
                className="px-10 py-5 bg-indigo-600 hover:bg-indigo-700 rounded-xl font-semibold text-lg transition shadow-lg shadow-indigo-500/20"
              >
                Send Message
              </a>
              <a
                href="https://cal.com"
                target="_blank"
                rel="noopener noreferrer"
                className="px-10 py-5 border border-indigo-500 text-indigo-400 hover:bg-indigo-500/10 rounded-xl font-semibold text-lg transition"
              >
                Book a Call
              </a>
            </div>

            <div className="mt-16 text-gray-500">
              <p>hello@aiautomation.com</p>
              <p className="mt-2">Lahore, Pakistan</p>
            </div>
          </div>
        </section>
      </main>

      <footer className="py-12 border-t border-slate-800 text-center text-gray-500">
        <p>© {new Date().getFullYear()} AI Automation. All rights reserved.</p>
      </footer>
    </div>
  );
}