const features = [
  {
    icon: "🦷",
    title: "At-Home Whitening",
    description: "Proven methods to whiten your teeth by up to 8 shades without expensive dental visits.",
  },
  {
    icon: "🔬",
    title: "Science-Backed",
    description: "Every tip and product is reviewed against clinical studies and dental research.",
  },
  {
    icon: "💰",
    title: "Budget Friendly",
    description: "We only recommend products under $50 that actually work — no overpriced gimmicks.",
  },
  {
    icon: "⚡",
    title: "Fast Results",
    description: "See a noticeable difference in as little as 7 days with the right routine.",
  },
  {
    icon: "🛡️",
    title: "Enamel Safe",
    description: "We prioritize methods that whiten without damaging your enamel or causing sensitivity.",
  },
  {
    icon: "📱",
    title: "Easy to Follow",
    description: "Simple, step-by-step guides you can start tonight — no special equipment required.",
  },
];

export default function Features() {
  return (
    <section className="py-20 px-5 bg-white">
      <div className="container mx-auto max-w-5xl">
        <div className="text-center mb-14">
          <h2 className="section-heading">Why SmileComeback?</h2>
          <p className="section-subheading mx-auto">
            We cut through the noise so you get real results, not false promises.
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((f) => (
            <div
              key={f.title}
              className="bg-white rounded-2xl p-6 border border-gray-100 shadow-card card-hover"
            >
              <div className="text-4xl mb-4">{f.icon}</div>
              <h3 className="text-lg font-bold text-gray-900 mb-2">{f.title}</h3>
              <p className="text-gray-500 text-sm leading-relaxed">{f.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
