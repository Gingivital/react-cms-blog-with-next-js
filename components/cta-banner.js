import Link from "next/link";

export default function CtaBanner({
  heading = "Ready to Reclaim Your Smile?",
  subheading = "Take our free 60-second quiz to find the exact whitening approach that works for your teeth.",
  ctaText = "Take the Free Quiz Now",
  ctaHref = "/smile-quiz",
  secondaryText = "See Our Top Picks",
  secondaryHref = "/teeth-whitening",
}) {
  return (
    <section className="py-20 px-5 bg-gradient-to-br from-brand-600 to-brand-800 text-white">
      <div className="container mx-auto max-w-3xl text-center">
        <h2 className="text-3xl md:text-4xl font-extrabold mb-4">{heading}</h2>
        <p className="text-brand-200 text-lg mb-8 max-w-xl mx-auto">{subheading}</p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link href={ctaHref}>
            <a className="btn-cta">{ctaText}</a>
          </Link>
          <Link href={secondaryHref}>
            <a className="inline-flex items-center justify-center px-8 py-4 rounded-full border-2 border-white text-white font-bold text-lg hover:bg-white hover:text-brand-700 transition-all duration-200">
              {secondaryText}
            </a>
          </Link>
        </div>
      </div>
    </section>
  );
}
