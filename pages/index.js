import Head from "next/head";
import Link from "next/link";

import Layout from "@/components/layout";
import Hero from "@/components/hero";
import Features from "@/components/features";
import Testimonials from "@/components/testimonials";
import CtaBanner from "@/components/cta-banner";
import { getPostsData } from "@/lib/api";

function BlogCard({ title, slug, excerpt, date, coverImage }) {
  return (
    <article className="bg-white rounded-2xl overflow-hidden shadow-card card-hover border border-gray-100 flex flex-col">
      {coverImage && (
        <div className="h-48 bg-brand-100 overflow-hidden">
          <img
            src={coverImage}
            alt={title}
            className="w-full h-full object-cover"
          />
        </div>
      )}
      {!coverImage && (
        <div className="h-48 bg-gradient-to-br from-brand-100 to-mint-100 flex items-center justify-center text-5xl">
          🦷
        </div>
      )}
      <div className="p-6 flex flex-col flex-1">
        <p className="text-xs text-brand-500 font-semibold uppercase tracking-wide mb-2">
          {date ? new Date(date).toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" }) : ""}
        </p>
        <h3 className="text-lg font-bold text-gray-900 mb-2 leading-snug">
          <Link href={`/posts/${slug}`}>
            <a className="hover:text-brand-600 transition-colors">{title}</a>
          </Link>
        </h3>
        <p className="text-gray-500 text-sm leading-relaxed flex-1">{excerpt}</p>
        <Link href={`/posts/${slug}`}>
          <a className="mt-4 text-brand-600 text-sm font-semibold hover:text-brand-700 transition-colors inline-flex items-center gap-1">
            Read more <span aria-hidden>→</span>
          </a>
        </Link>
      </div>
    </article>
  );
}

function TrustBar() {
  const items = [
    { icon: "👩‍⚕️", label: "Dentist Reviewed" },
    { icon: "🔬", label: "Science Backed" },
    { icon: "💯", label: "Honest Reviews" },
    { icon: "🏆", label: "47k+ Readers" },
  ];
  return (
    <div className="bg-white border-y border-gray-100 py-4 px-5">
      <div className="container mx-auto max-w-5xl">
        <div className="flex flex-wrap justify-center md:justify-between gap-6">
          {items.map((item) => (
            <div key={item.label} className="flex items-center gap-2 text-sm font-medium text-gray-600">
              <span className="text-xl">{item.icon}</span>
              <span>{item.label}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function Home({ posts }) {
  return (
    <Layout>
      <Head>
        <title>SmileComeback — Get Your Smile Back</title>
        <meta
          name="description"
          content="Science-backed teeth whitening tips, honest product reviews, and everything you need to reclaim a confident, brilliant smile — without the dentist bills."
        />
        <meta property="og:title" content="SmileComeback — Get Your Smile Back" />
        <meta
          property="og:description"
          content="Science-backed tips and honest reviews to help you whiten and love your smile."
        />
      </Head>

      <Hero />
      <TrustBar />
      <Features />

      {/* Blog Preview */}
      {posts && posts.length > 0 && (
        <section className="py-20 px-5 bg-gray-50">
          <div className="container mx-auto max-w-5xl">
            <div className="flex items-end justify-between mb-10">
              <div>
                <h2 className="section-heading">From the Blog</h2>
                <p className="text-gray-500 mt-2">Tips, guides, and reviews to brighten your smile</p>
              </div>
              <Link href="/posts">
                <a className="text-brand-600 font-semibold text-sm hover:text-brand-700 transition-colors hidden sm:block">
                  All articles →
                </a>
              </Link>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {posts.slice(0, 3).map((post) => (
                <BlogCard
                  key={post.slug}
                  title={post.title}
                  slug={post.slug}
                  excerpt={post.summary}
                  date={post.published}
                  coverImage={post.featured_image}
                />
              ))}
            </div>
            <div className="mt-10 text-center sm:hidden">
              <Link href="/posts">
                <a className="btn-secondary">All articles</a>
              </Link>
            </div>
          </div>
        </section>
      )}

      {/* Fallback if no CMS posts */}
      {(!posts || posts.length === 0) && (
        <section className="py-20 px-5 bg-gray-50">
          <div className="container mx-auto max-w-5xl text-center">
            <h2 className="section-heading mb-4">From the Blog</h2>
            <p className="text-gray-500 mb-8">Connect ButterCMS to load your smile articles here.</p>
            <Link href="/posts">
              <a className="btn-primary">Explore Blog</a>
            </Link>
          </div>
        </section>
      )}

      <Testimonials />
      <CtaBanner />
    </Layout>
  );
}

export async function getServerSideProps() {
  try {
    const { posts } = await getPostsData(1, 3);
    return { props: { posts: posts || [] } };
  } catch {
    return { props: { posts: [] } };
  }
}
