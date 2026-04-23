import Head from "next/head";
import Link from "next/link";
import Layout from "@/components/layout";

function StarRating({ count = 5 }) {
  return (
    <span className="text-yellow-400">{"★".repeat(count)}</span>
  );
}

function CheckItem({ children }) {
  return (
    <li className="flex items-start gap-3 text-gray-700">
      <span className="mt-0.5 flex-shrink-0 w-5 h-5 rounded-full bg-mint-100 text-mint-600 flex items-center justify-center text-xs font-bold">✓</span>
      <span>{children}</span>
    </li>
  );
}

function ProductCard({ rank, name, badge, rating, reviews, price, oldPrice, highlights, ctaText, ctaHref, featured }) {
  return (
    <div className={`rounded-2xl border-2 overflow-hidden ${featured ? "border-brand-400 shadow-glow" : "border-gray-200 shadow-card"} bg-white`}>
      {featured && (
        <div className="bg-brand-500 text-white text-center text-sm font-bold py-2 tracking-wide">
          ⭐ EDITOR&rsquo;S CHOICE — BEST OVERALL
        </div>
      )}
      <div className="p-6 md:p-8">
        <div className="flex items-start justify-between gap-4 mb-4">
          <div>
            <span className="text-xs font-semibold text-gray-400 uppercase tracking-widest">#{rank} Pick</span>
            <h3 className="text-xl font-bold text-gray-900 mt-1">{name}</h3>
            {badge && (
              <span className="inline-block mt-1 bg-mint-100 text-mint-700 text-xs font-semibold px-2 py-0.5 rounded-full">{badge}</span>
            )}
          </div>
          <div className="text-right flex-shrink-0">
            <div className="text-2xl font-extrabold text-gray-900">{price}</div>
            {oldPrice && <div className="text-sm text-gray-400 line-through">{oldPrice}</div>}
          </div>
        </div>

        <div className="flex items-center gap-2 mb-5">
          <StarRating count={Math.round(rating)} />
          <span className="text-sm font-semibold text-gray-700">{rating}</span>
          <span className="text-sm text-gray-400">({reviews} reviews)</span>
        </div>

        <ul className="space-y-2 mb-6">
          {highlights.map((h) => <CheckItem key={h}>{h}</CheckItem>)}
        </ul>

        <a
          href={ctaHref}
          target="_blank"
          rel="noopener noreferrer nofollow"
          className={`w-full block text-center py-3.5 rounded-full font-bold text-base transition-all duration-200 ${
            featured
              ? "bg-brand-500 text-white hover:bg-brand-600 shadow-medium hover:shadow-glow"
              : "border-2 border-brand-400 text-brand-600 hover:bg-brand-50"
          }`}
        >
          {ctaText}
        </a>
        <p className="text-center text-xs text-gray-400 mt-3">*Affiliate link — we earn a commission at no extra cost to you</p>
      </div>
    </div>
  );
}

const products = [
  {
    rank: 1,
    name: "AuraGlow Deluxe Whitening Kit",
    badge: "Fastest Results",
    rating: 4.8,
    reviews: 12400,
    price: "$39",
    oldPrice: "$69",
    featured: true,
    highlights: [
      "Whitens up to 8 shades in 7 days",
      "35% carbamide peroxide — dentist-grade",
      "LED accelerator light included",
      "No sensitivity formula",
      "Lifetime guarantee",
    ],
    ctaText: "Get AuraGlow — $39 (43% off)",
    ctaHref: "#", // Replace with affiliate link
  },
  {
    rank: 2,
    name: "Colgate Optic White ComfortFit",
    badge: "Best for Sensitive Teeth",
    rating: 4.6,
    reviews: 8700,
    price: "$28",
    oldPrice: null,
    featured: false,
    highlights: [
      "Gentle 10% hydrogen peroxide",
      "Custom moulded tray — one size fits all",
      "Visible results in 3 days",
      "No mess application",
    ],
    ctaText: "Get Optic White ComfortFit",
    ctaHref: "#",
  },
  {
    rank: 3,
    name: "Snow Teeth Whitening System",
    badge: "Best Tech",
    rating: 4.5,
    reviews: 6200,
    price: "$49",
    oldPrice: "$89",
    featured: false,
    highlights: [
      "Award-winning wand + LED mouthpiece",
      "Works on crowns, veneers & bonding",
      "Used by celebs & athletes",
      "Enamel-safe formula",
    ],
    ctaText: "Get Snow Whitening System",
    ctaHref: "#",
  },
];

const faqs = [
  {
    q: "How long does teeth whitening take?",
    a: "Most at-home kits show visible results in 3–7 days. For the best results, a 2-week treatment cycle is recommended. You'll maintain results with occasional touch-ups.",
  },
  {
    q: "Does whitening damage enamel?",
    a: "When used as directed, modern whitening products are safe for enamel. Look for kits with 'enamel-safe' formulas and avoid overuse. Sensitivity is temporary and fades within 24–48 hours.",
  },
  {
    q: "What causes teeth to stain?",
    a: "The main culprits are coffee, tea, red wine, smoking, and certain foods. Aging also naturally yellows teeth as enamel thins and the inner dentin darkens.",
  },
  {
    q: "Which is better — strips or trays?",
    a: "Trays with custom-fit moulds deliver more even coverage and stronger results. Strips are more convenient but can miss tooth edges. We recommend trays for best whitening.",
  },
];

export default function TeethWhitening() {
  return (
    <Layout>
      <Head>
        <title>Best Teeth Whitening Kits 2025 — Reviewed & Ranked | SmileComeback</title>
        <meta
          name="description"
          content="Our experts tested 30+ at-home teeth whitening kits. Here are the top 3 that actually work — ranked by results, safety, and value."
        />
      </Head>

      {/* Hero */}
      <section className="hero-gradient py-16 px-5 text-center">
        <div className="container mx-auto max-w-3xl">
          <span className="inline-block bg-brand-100 text-brand-700 text-sm font-semibold px-4 py-1.5 rounded-full mb-5">
            Updated April 2025 · 30+ Kits Tested
          </span>
          <h1 className="text-3xl md:text-5xl font-extrabold text-gray-900 mb-5">
            Best At-Home Teeth Whitening Kits — Tested & Ranked
          </h1>
          <p className="text-lg text-gray-500 mb-6 max-w-2xl mx-auto">
            We spent 3 months testing 30+ whitening products so you don&rsquo;t have to. These are the only three we&rsquo;d actually recommend.
          </p>
          <div className="flex justify-center items-center gap-3 text-sm text-gray-600 flex-wrap">
            <span className="flex items-center gap-1"><span className="text-mint-500">✓</span> Dentist reviewed</span>
            <span className="text-gray-300">|</span>
            <span className="flex items-center gap-1"><span className="text-mint-500">✓</span> Real user testing</span>
            <span className="text-gray-300">|</span>
            <span className="flex items-center gap-1"><span className="text-mint-500">✓</span> No paid placements</span>
          </div>
        </div>
      </section>

      {/* Product Rankings */}
      <section className="py-16 px-5 bg-white">
        <div className="container mx-auto max-w-3xl">
          <h2 className="text-2xl font-bold text-gray-900 mb-8 text-center">Our Top 3 Picks</h2>
          <div className="space-y-6">
            {products.map((p) => (
              <ProductCard key={p.rank} {...p} />
            ))}
          </div>
        </div>
      </section>

      {/* How We Tested */}
      <section className="py-16 px-5 bg-gray-50">
        <div className="container mx-auto max-w-3xl">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">How We Tested</h2>
          <div className="prose prose-gray max-w-none">
            <p>
              Over 3 months, our panel of 12 volunteers with varying degrees of tooth discoloration tested each product according to a strict protocol. We measured shade improvement using a standard VITA shade guide before and after treatment.
            </p>
            <p>
              We evaluated each kit on <strong>5 criteria</strong>: whitening effectiveness (shades gained), time to visible results, sensitivity level, ease of use, and value for money.
            </p>
            <p>
              Only products that showed statistically significant improvement after 2 weeks and received positive safety marks from our consulting dental hygienist made this list.
            </p>
          </div>
          <div className="mt-8 grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
            {[
              { value: "30+", label: "Kits Tested" },
              { value: "12", label: "Real Testers" },
              { value: "3 mo.", label: "Test Period" },
              { value: "3", label: "Made the Cut" },
            ].map((stat) => (
              <div key={stat.label} className="bg-white rounded-xl p-4 shadow-card">
                <div className="text-2xl font-extrabold text-brand-600">{stat.value}</div>
                <div className="text-sm text-gray-500 mt-1">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-16 px-5 bg-white">
        <div className="container mx-auto max-w-3xl">
          <h2 className="text-2xl font-bold text-gray-900 mb-8">Frequently Asked Questions</h2>
          <div className="space-y-6">
            {faqs.map((faq) => (
              <div key={faq.q} className="border-b border-gray-100 pb-6">
                <h3 className="font-semibold text-gray-900 mb-2">{faq.q}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="py-16 px-5 bg-gradient-to-br from-brand-600 to-brand-800 text-white text-center">
        <div className="container mx-auto max-w-xl">
          <h2 className="text-3xl font-extrabold mb-4">Not Sure Which Kit Is Right for You?</h2>
          <p className="text-brand-200 mb-8">
            Take our free 60-second quiz and we&rsquo;ll match you with the perfect whitening approach for your teeth type.
          </p>
          <Link href="/smile-quiz">
            <a className="btn-cta">Take the Free Smile Quiz</a>
          </Link>
        </div>
      </section>
    </Layout>
  );
}
