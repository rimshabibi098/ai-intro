// src/app/about/page.tsx
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About Us – AI Automation",
  description: "Learn about our mission to transform businesses with intelligent AI automation solutions.",
};

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-gradient-to-r from-pink-950 via-purple-950 to-indigo-950 text-gray-100 relative overflow-hidden">
      {/* Background effects */}
      <div className="absolute inset-0 opacity-25 pointer-events-none">
        <div className="absolute inset-0 bg-[conic-gradient(at_top_right,_var(--tw-gradient-stops))] from-fuchsia-900/30 via-purple-800/20 to-transparent"></div>
      </div>

      {/* Floating glowing elements */}
      <div className="absolute top-20 left-10 w-64 h-64 bg-gradient-to-br from-pink-500/20 to-purple-500/10 rounded-full blur-3xl animate-float"></div>
      <div className="absolute bottom-32 right-16 w-80 h-80 bg-gradient-to-tl from-cyan-400/15 to-blue-500/10 rounded-full blur-3xl animate-float delay-1000"></div>
      <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gradient-to-br from-fuchsia-500/10 via-purple-500/5 to-transparent rounded-full blur-3xl pointer-events-none"></div>

      {/* Navbar */}
      <nav className="sticky top-0 z-50 bg-black/60 backdrop-blur-xl border-b border-purple-500/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="text-2xl font-bold bg-gradient-to-r from-pink-400 via-fuchsia-400 to-purple-400 bg-clip-text text-transparent">
              AI Automation
            </div>

            <div className="hidden md:flex space-x-1">
              {["Home", "About", "Services", "Skills", "Contact"].map((item) => (
                <a
                  key={item}
                  href={item === "Home" ? "/" : `#${item.toLowerCase()}`}
                  className="px-4 py-2 rounded-lg text-sm font-medium text-gray-200 hover:text-white hover:bg-purple-500/20 transition"
                >
                  {item}
                </a>
              ))}
            </div>

            <div className="md:hidden">
              <button className="text-gray-200 hover:text-white">
                <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </nav>

      <main className="relative z-10 pt-20 pb-24">
        {/* Hero / Page Header */}
        <section className="text-center px-6 mb-20">
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold mb-6 bg-gradient-to-r from-pink-300 via-fuchsia-300 to-purple-300 bg-clip-text text-transparent">
            About Us
          </h1>
          <p className="text-xl md:text-2xl text-gray-200 max-w-3xl mx-auto drop-shadow-md">
            We build the future — one intelligent automation at a time
          </p>
        </section>

        {/* Mission & Vision */}
        <section className="px-6 max-w-6xl mx-auto mb-24">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl md:text-5xl font-bold mb-8 text-purple-300">
                Our Mission
              </h2>
              <div className="space-y-6 text-lg text-gray-200">
                <p>
                  Hum businesses ko boring, time-consuming aur repetitive kaam se azaad karte hain.
                </p>
                <p>
                  Modern AI aur intelligent automation ke zariye hum companies ko fast, smart aur cost-effective banate hain — taake aap apne core business aur creativity par focus kar sakein.
                </p>
                <p className="font-semibold text-purple-300">
                  Less manual work. More innovation. Better results.
                </p>
              </div>
            </div>

            <div className="rounded-2xl overflow-hidden border border-purple-800/40 shadow-2xl shadow-purple-900/30">
              <img
                src="https://images.unsplash.com/photo-1551434678-e076c223a692?w=800&auto=format&fit=crop&q=80"
                alt="Team collaborating on futuristic technology"
                className="w-full h-auto object-cover"
              />
            </div>
          </div>
        </section>

        {/* Why Choose Us */}
        <section className="px-6 py-16 bg-black/30 backdrop-blur-sm">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-4xl md:text-5xl font-bold mb-12 text-center text-purple-300">
              Why Businesses Choose Us
            </h2>

            <div className="grid md:grid-cols-3 gap-8">
              {[
                {
                  title: "Latest AI Technology",
                  desc: "Hum sirf purane tools nahi — latest LLMs, RAG, LangChain, vector databases aur custom agents ka istemal karte hain.",
                  icon: "🚀",
                },
                {
                  title: "Real Business Impact",
                  desc: "Sirf demo nahi — measurable time saving, cost reduction aur scalability deliver karte hain.",
                  icon: "📈",
                },
                {
                  title: "Pakistan se Global",
                  desc: "Lahore based team, lekin duniya bhar ke clients ke saath kaam kar rahe hain — fast delivery aur clear communication.",
                  icon: "🌍",
                },
              ].map((item, i) => (
                <div
                  key={i}
                  className="bg-black/40 border border-purple-800/40 rounded-xl p-8 hover:border-purple-500/60 transition-all hover:shadow-xl hover:shadow-purple-600/20 backdrop-blur-sm"
                >
                  <div className="text-5xl mb-4">{item.icon}</div>
                  <h3 className="text-2xl font-semibold mb-4 text-purple-300">
                    {item.title}
                  </h3>
                  <p className="text-gray-300">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Team / Values */}
        <section className="px-6 py-20 max-w-5xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold mb-12 text-center text-purple-300">
            Our Core Values
          </h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 text-center">
            {[
              "Innovation First",
              "Client Success",
              "Transparency",
              "Fast Execution",
              "Continuous Learning",
              "Long-term Partnership",
            ].map((value) => (
              <div
                key={value}
                className="py-10 px-6 bg-black/40 rounded-xl border border-purple-800/40 hover:border-purple-500/60 transition-all hover:bg-purple-950/30"
              >
                <p className="text-xl font-semibold text-purple-200">{value}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Call to Action */}
        <section className="text-center px-6">
          <h2 className="text-3xl md:text-4xl font-bold mb-8 text-purple-300">
            Ready to automate your future?
          </h2>
          <div className="flex flex-col sm:flex-row justify-center gap-6">
            <a
              href="/#contact"
              className="px-10 py-5 bg-gradient-to-r from-pink-600 to-purple-600 hover:from-pink-500 hover:to-purple-500 rounded-xl font-semibold text-lg transition shadow-lg shadow-purple-600/30"
            >
              Get in Touch
            </a>
            <a
              href="mailto:hello@aiautomation.com"
              className="px-10 py-5 border border-purple-400 text-purple-300 hover:bg-purple-500/20 rounded-xl font-semibold text-lg transition"
            >
              Send Email
            </a>
          </div>
        </section>
      </main>

      <footer className="py-12 border-t border-purple-900/30 text-center text-gray-400 relative z-10">
        <p>© {new Date().getFullYear()} AI Automation. All rights reserved.</p>
        <p className="mt-2">Lahore, Pakistan</p>
      </footer>
    </div>
  );
}