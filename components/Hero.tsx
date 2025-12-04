export default function Hero() {
  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-gray-50 to-gray-100">
      <div className="max-w-4xl mx-auto text-center">
        <h1 className="text-5xl sm:text-6xl font-bold text-gray-900 mb-6">
          Designer & Creative Thinker
        </h1>
        <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
          I craft beautiful digital experiences that connect brands with their audiences.
          Specializing in UI/UX, branding, and web design.
        </p>
        <div className="flex gap-4 justify-center">
          <a
            href="/contact"
            className="px-6 py-3 bg-primary text-white rounded-lg font-medium hover:bg-blue-600 transition-colors"
          >
            Get in Touch
          </a>
          <a
            href="#projects"
            className="px-6 py-3 bg-white text-gray-900 rounded-lg font-medium border border-gray-300 hover:bg-gray-50 transition-colors"
          >
            View Projects
          </a>
        </div>
      </div>
    </section>
  );
}