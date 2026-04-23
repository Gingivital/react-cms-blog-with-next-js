import Link from "next/link";

export default function Hero() {
  return (
    <section className="hero-gradient py-20 md:py-32 px-5">
      <div className="container mx-auto max-w-5xl">
        <div className="flex flex-col md:flex-row items-center gap-12">
          {/* Text */}
          <div className="flex-1 text-center md:text-left">
            <span className="inline-block bg-brand-100 text-brand-700 text-sm font-semibold px-4 py-1.5 rounded-full mb-5">
              #1 Smile Confidence Resource
            </span>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-gray-900 leading-tight mb-6">
              Get Your{" "}
              <span className="text-brand-500">Smile Back.</span>
              <br />
              Feel Like Yourself Again.
            </h1>
            <p className="text-lg md:text-xl text-gray-500 leading-relaxed mb-8 max-w-lg">
              Science-backed tips and honest product reviews to help you whiten, brighten, and love your smile — without the dentist bills.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
              <Link href="/smile-quiz">
                <a className="btn-cta">Take the Free Smile Quiz</a>
              </Link>
              <Link href="/posts">
                <a className="btn-secondary">Read the Blog</a>
              </Link>
            </div>
            <p className="mt-5 text-sm text-gray-400">
              Join 47,000+ readers who've transformed their smiles
            </p>
          </div>

          {/* Visual */}
          <div className="flex-1 flex justify-center">
            <div className="relative w-72 h-72 md:w-96 md:h-96">
              {/* Decorative circles */}
              <div className="absolute inset-0 rounded-full bg-brand-100 opacity-60"></div>
              <div className="absolute inset-8 rounded-full bg-brand-200 opacity-50"></div>
              <div className="absolute inset-16 rounded-full bg-brand-300 opacity-40 flex items-center justify-center">
                <span className="text-8xl md:text-9xl select-none">😁</span>
              </div>
              {/* Floating badges */}
              <div className="absolute -top-4 -right-4 bg-white rounded-2xl shadow-card px-4 py-2 text-sm font-semibold text-gray-800 flex items-center gap-2">
                <span className="text-yellow-400">★★★★★</span>
                <span>4.9/5</span>
              </div>
              <div className="absolute -bottom-4 -left-4 bg-white rounded-2xl shadow-card px-4 py-2 text-sm font-semibold text-gray-800">
                ✓ No dentist needed
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
