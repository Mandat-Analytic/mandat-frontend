export default function Home() {
  return (
    <main className="min-h-screen bg-white text-gray-900">
      {/* Navbar */}
      <header className="flex justify-between items-center px-8 py-4 shadow">
        <h1 className="text-xl font-bold text-blue-900">Mandat Analytic</h1>
        <nav>
          <a href="#services" className="px-4 hover:text-blue-600">Services</a>
          <a href="#contact" className="px-4 hover:text-blue-600">Contact</a>
        </nav>
      </header>

      {/* Hero */}
      <section className="text-center py-24 bg-gray-50">
        <h2 className="text-4xl font-bold text-blue-900">Turning Data Into Strategy</h2>
        <p className="mt-4 text-lg text-gray-600">
          We empower organizations with audience profiling and sentiment analysis dashboards.
        </p>
        <button className="mt-6 px-6 py-3 bg-blue-900 text-white rounded-lg shadow hover:bg-blue-700">
          Get Started
        </button>
      </section>

      {/* Services */}
      <section id="services" className="py-20 px-10 bg-white">
        <h3 className="text-2xl font-bold text-center mb-10">Our Services</h3>
        <div className="grid md:grid-cols-2 gap-8">
          <div className="p-6 border rounded-xl shadow hover:shadow-lg">
            <h4 className="font-semibold text-xl text-blue-900">Audience Profiling Dashboard</h4>
            <p className="mt-3 text-gray-600">
              Segment and understand your audience with precision for better decision making.
            </p>
          </div>
          <div className="p-6 border rounded-xl shadow hover:shadow-lg">
            <h4 className="font-semibold text-xl text-blue-900">Sentiment Analysis Dashboard</h4>
            <p className="mt-3 text-gray-600">
              Track perceptions and identify emerging trends in real time.
            </p>
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="py-20 bg-gray-50 text-center">
        <h3 className="text-2xl font-bold mb-6">Let’s Work Together</h3>
        <p className="mb-4 text-gray-600">Reach us at: <span className="font-semibold">info@mandatanalytic.com</span></p>
        <button className="px-6 py-3 bg-blue-600 text-white rounded-lg shadow hover:bg-blue-900">
          Contact Us
        </button>
      </section>

      {/* Footer */}
      <footer className="text-center py-6 bg-blue-900 text-white">
        © {new Date().getFullYear()} Mandat Analytic. All rights reserved.
      </footer>
    </main>
  )
}
