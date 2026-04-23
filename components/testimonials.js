const testimonials = [
  {
    name: "Sarah M.",
    location: "Austin, TX",
    avatar: "SM",
    stars: 5,
    text: "I was embarrassed to smile in photos for years. After following SmileComeback's guide for 3 weeks, my teeth are noticeably whiter and I actually look forward to photos now!",
  },
  {
    name: "James R.",
    location: "Chicago, IL",
    avatar: "JR",
    stars: 5,
    text: "Spent years wasting money on strips that didn't work. SmileComeback pointed me to a product that actually delivered results in a week. Wish I found this sooner.",
  },
  {
    name: "Priya K.",
    location: "San Francisco, CA",
    avatar: "PK",
    stars: 5,
    text: "The quiz helped me figure out exactly why my whitening wasn't working. The personalized recommendation was spot-on. My smile has never looked better.",
  },
];

function StarRating({ count }) {
  return (
    <div className="flex gap-0.5 text-yellow-400 text-sm">
      {Array.from({ length: count }).map((_, i) => (
        <span key={i}>★</span>
      ))}
    </div>
  );
}

export default function Testimonials() {
  return (
    <section className="py-20 px-5 bg-brand-50">
      <div className="container mx-auto max-w-5xl">
        <div className="text-center mb-14">
          <h2 className="section-heading">Real People, Real Smiles</h2>
          <p className="section-subheading mx-auto">
            Thousands of readers have already reclaimed their confidence.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((t) => (
            <div key={t.name} className="bg-white rounded-2xl p-6 shadow-card card-hover">
              <StarRating count={t.stars} />
              <p className="mt-4 text-gray-600 text-sm leading-relaxed">&ldquo;{t.text}&rdquo;</p>
              <div className="mt-5 flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-brand-100 text-brand-700 flex items-center justify-center font-bold text-sm">
                  {t.avatar}
                </div>
                <div>
                  <p className="font-semibold text-gray-900 text-sm">{t.name}</p>
                  <p className="text-gray-400 text-xs">{t.location}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
