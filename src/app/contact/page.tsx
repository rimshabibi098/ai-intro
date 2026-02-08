// src/app/contact/page.tsx
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact Us – AI Automation",
  description: "Get in touch with us to discuss your AI automation needs. We're here to help!",
};

export default function ContactPage() {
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
                  href={item === "Home" ? "/" : `/${item.toLowerCase()}`}
                  className={`px-4 py-2 rounded-lg text-sm font-medium ${
                    item === "Contact"
                      ? "bg-purple-600/30 text-white"
                      : "text-gray-200 hover:text-white hover:bg-purple-500/20"
                  } transition`}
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
        {/* Page Header */}
        <section className="text-center px-6 mb-16">
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold mb-6 bg-gradient-to-r from-pink-300 via-fuchsia-300 to-purple-300 bg-clip-text text-transparent">
            Get in Touch
          </h1>
          <p className="text-xl md:text-2xl text-gray-200 max-w-3xl mx-auto">
            Ready to transform your business with AI automation? Let's talk!
          </p>
        </section>

        {/* Contact Options */}
        <section className="px-6 max-w-6xl mx-auto mb-20">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Card 1 - Email */}
            <div className="bg-black/40 border border-purple-800/40 rounded-2xl p-8 text-center hover:border-purple-500/60 transition-all hover:shadow-xl hover:shadow-purple-600/20 backdrop-blur-sm">
              <div className="w-16 h-16 mx-auto mb-6 rounded-full bg-purple-900/30 flex items-center justify-center">
                <svg className="w-8 h-8 text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
              </div>
              <h3 className="text-2xl font-semibold mb-4 text-purple-300">Email Us</h3>
              <p className="text-gray-300 mb-6">
                Send us your questions or project details — we'll reply within 24 hours.
              </p>
              <a
                href="mailto:hello@aiautomation.com"
                className="inline-block px-8 py-4 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-500 hover:to-pink-500 rounded-xl font-semibold transition shadow-lg shadow-purple-600/30"
              >
                hello@aiautomation.com
              </a>
            </div>

            {/* Card 2 - Book a Call */}
            <div className="bg-black/40 border border-purple-800/40 rounded-2xl p-8 text-center hover:border-purple-500/60 transition-all hover:shadow-xl hover:shadow-purple-600/20 backdrop-blur-sm">
              <div className="w-16 h-16 mx-auto mb-6 rounded-full bg-purple-900/30 flex items-center justify-center">
                <svg className="w-8 h-8 text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </div>
              <h3 className="text-2xl font-semibold mb-4 text-purple-300">Book a Call</h3>
              <p className="text-gray-300 mb-6">
                Schedule a 30-minute discovery call to discuss your automation needs.
              </p>
              <a
                href="https://cal.com/yourusername" // ← yahan apna real cal.com link daal dena
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block px-10 py-4 bg-gradient-to-r from-pink-600 to-purple-600 hover:from-pink-500 hover:to-purple-500 rounded-xl font-semibold transition shadow-lg shadow-purple-600/30"
              >
                Book Discovery Call
              </a>
            </div>

            {/* Card 3 - WhatsApp */}
            <div className="bg-black/40 border border-purple-800/40 rounded-2xl p-8 text-center hover:border-purple-500/60 transition-all hover:shadow-xl hover:shadow-purple-600/20 backdrop-blur-sm">
              <div className="w-16 h-16 mx-auto mb-6 rounded-full bg-purple-900/30 flex items-center justify-center">
                <svg className="w-8 h-8 text-purple-400" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12.031 6.172c-3.181 0-5.767 2.586-5.768 5.766-.001 1.298.38 2.27 1.019 3.287l-.582 2.128 2.182-.573c.978.58 1.911.928 3.145.929 3.178 0 5.767-2.587 5.768-5.766.001-3.187-2.575-5.77-5.764-5.771zM12.03 17.664c-1.024 0-2.029-.307-2.851-.911l-.204-.122-2.105.552.562-2.054-.132-.211c-.654-1.048-1.003-2.26-1.002-3.498.001-2.895 2.355-5.248 5.251-5.249 2.895 0 5.249 2.355 5.248 5.25-.001 2.896-2.354 5.249-5.249 5.249z" />
                  <path d="M17.332 14.647c-.123-.063-.72-.354-.832-.394-.112-.04-.195-.06-.278.063-.082.123-.319.394-.388.475-.069.081-.138.092-.256.03-.118-.063-.498-.183-.948-.583-.35-.304-.586-.679-.655-.762-.069-.082-.007-.127.052-.168.053-.038.118-.1.177-.151.059-.051.083-.087.125-.145.042-.058.021-.109-.01-.163-.032-.053-.278-.669-.378-.911-.099-.242-.198-.209-.273-.212h-.595c-.095 0-.248.037-.378.176-.13.138-.497.485-.497 1.183 0 .698.51 1.372.581 1.467.072.095.997 1.521 2.416 2.132.338.146.6.232.805.265.169.034.323.029.446.018.136-.012.415-.169.473-.332.058-.164.058-.305.041-.334-.018-.029-.068-.048-.137-.081z" />
                </svg>
              </div>
              <h3 className="text-2xl font-semibold mb-4 text-purple-300">WhatsApp</h3>
              <p className="text-gray-300 mb-6">
                Quick chat? Message us directly on WhatsApp.
              </p>
              <a
                href="https://wa.me/923001234567" // ← apna real WhatsApp number daal dena
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block px-10 py-4 bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-500 hover:to-emerald-500 rounded-xl font-semibold transition shadow-lg shadow-green-600/30"
              >
                Chat on WhatsApp
              </a>
            </div>
          </div>
        </section>

        {/* Simple Contact Form */}
        <section className="px-6 max-w-3xl mx-auto">
          <div className="bg-black/40 border border-purple-800/40 rounded-2xl p-8 md:p-12 backdrop-blur-sm">
            <h2 className="text-3xl md:text-4xl font-bold mb-8 text-center text-purple-300">
              Send us a Message
            </h2>

            <form className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-gray-300 mb-2">
                    Full Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    className="w-full px-5 py-3 bg-black/50 border border-purple-700/50 rounded-lg focus:outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-500/30 text-white"
                    placeholder="Your name"
                  />
                </div>

                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-gray-300 mb-2">
                    Email Address
                  </label>
                  <input
                    type="email"
                    id="email"
                    className="w-full px-5 py-3 bg-black/50 border border-purple-700/50 rounded-lg focus:outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-500/30 text-white"
                    placeholder="your@email.com"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="subject" className="block text-sm font-medium text-gray-300 mb-2">
                  Subject
                </label>
                <input
                  type="text"
                  id="subject"
                  className="w-full px-5 py-3 bg-black/50 border border-purple-700/50 rounded-lg focus:outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-500/30 text-white"
                  placeholder="Project / Question / Partnership"
                />
              </div>

              <div>
                <label htmlFor="message" className="block text-sm font-medium text-gray-300 mb-2">
                  Your Message
                </label>
                <textarea
                  id="message"
                  rows={6}
                  className="w-full px-5 py-3 bg-black/50 border border-purple-700/50 rounded-lg focus:outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-500/30 text-white resize-none"
                  placeholder="Tell us about your project or question..."
                ></textarea>
              </div>

              <button
                type="submit"
                className="w-full py-5 bg-gradient-to-r from-pink-600 to-purple-600 hover:from-pink-500 hover:to-purple-500 rounded-xl font-semibold text-lg transition shadow-lg shadow-purple-600/30"
              >
                Send Message
              </button>
            </form>
          </div>
        </section>

        {/* Location & Final CTA */}
        <section className="text-center mt-20 px-6">
          <p className="text-xl text-gray-300 mb-6">
            Based in <span className="text-purple-300 font-semibold">Lahore, Pakistan</span> — serving clients worldwide
          </p>
          <p className="text-gray-400">
            We usually respond within 24 hours
          </p>
        </section>
      </main>

      <footer className="py-12 border-t border-purple-900/30 text-center text-gray-400 relative z-10">
        <p>© {new Date().getFullYear()} AI Automation. All rights reserved.</p>
        <p className="mt-2">Lahore, Pakistan</p>
      </footer>
    </div>
  );
}