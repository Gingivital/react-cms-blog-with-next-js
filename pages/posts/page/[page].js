import Link from "next/link";
import Head from "next/head";
import { useRouter } from "next/router";
import ErrorPage from "next/error";

import Layout from "@/components/layout";
import CtaBanner from "@/components/cta-banner";
import { getPostsData, getAllPostsPaginated } from "@/lib/api";

function BlogCard({ title, coverImage, date, excerpt, author, slug }) {
  return (
    <article className="bg-white rounded-2xl overflow-hidden shadow-card card-hover border border-gray-100 flex flex-col">
      {coverImage ? (
        <div className="h-48 overflow-hidden">
          <img src={coverImage} alt={title} className="w-full h-full object-cover" />
        </div>
      ) : (
        <div className="h-48 bg-gradient-to-br from-brand-100 to-mint-100 flex items-center justify-center text-5xl">
          🦷
        </div>
      )}
      <div className="p-6 flex flex-col flex-1">
        <p className="text-xs text-brand-500 font-semibold uppercase tracking-wide mb-2">
          {date
            ? new Date(date).toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" })
            : ""}
        </p>
        <h2 className="text-lg font-bold text-gray-900 mb-2 leading-snug">
          <Link href={`/posts/${slug}`}>
            <a className="hover:text-brand-600 transition-colors">{title}</a>
          </Link>
        </h2>
        <p className="text-gray-500 text-sm leading-relaxed flex-1 line-clamp-3">{excerpt}</p>
        {author && (
          <div className="mt-4 flex items-center gap-2">
            {author.profile_image && (
              <img
                src={author.profile_image}
                alt={`${author.first_name} ${author.last_name}`}
                className="w-7 h-7 rounded-full object-cover"
              />
            )}
            <span className="text-xs text-gray-500 font-medium">
              {author.first_name} {author.last_name}
            </span>
          </div>
        )}
        <Link href={`/posts/${slug}`}>
          <a className="mt-4 text-brand-600 text-sm font-semibold hover:text-brand-700 transition-colors inline-flex items-center gap-1">
            Read more <span aria-hidden>→</span>
          </a>
        </Link>
      </div>
    </article>
  );
}

export default function Posts({ posts, prevPage, nextPage }) {
  const router = useRouter();
  if (!router.isFallback && !posts) {
    return <ErrorPage statusCode={404} />;
  }

  return (
    <Layout>
      <Head>
        <title>Smile Blog — Tips, Reviews & Guides | SmileComeback</title>
        <meta name="description" content="Science-backed teeth whitening tips, smile confidence guides, and honest product reviews." />
      </Head>

      {/* Page header */}
      <div className="hero-gradient py-14 px-5 text-center">
        <div className="container mx-auto max-w-2xl">
          <h1 className="text-4xl font-extrabold text-gray-900 mb-3">The Smile Blog</h1>
          <p className="text-gray-500 text-lg">
            Tips, reviews, and science-backed guides to help you get a whiter, healthier smile.
          </p>
        </div>
      </div>

      <section className="py-14 px-5 bg-white">
        <div className="container mx-auto max-w-5xl">
          {router.isFallback ? (
            <div className="text-center py-20 text-gray-400">Loading...</div>
          ) : (
            <>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {posts.map((post) => (
                  <BlogCard
                    key={post.slug}
                    title={post.title}
                    coverImage={post.featured_image}
                    date={post.published}
                    author={post.author}
                    slug={post.slug}
                    excerpt={post.summary}
                  />
                ))}
              </div>

              {/* Pagination */}
              {(prevPage || nextPage) && (
                <div className="mt-12 flex justify-center gap-3">
                  {prevPage && (
                    <Link href={`/posts/page/${prevPage}`}>
                      <a className="btn-secondary text-sm py-2 px-5 flex items-center gap-2">
                        ← Newer posts
                      </a>
                    </Link>
                  )}
                  {nextPage && (
                    <Link href={`/posts/page/${nextPage}`}>
                      <a className="btn-secondary text-sm py-2 px-5 flex items-center gap-2">
                        Older posts →
                      </a>
                    </Link>
                  )}
                </div>
              )}
            </>
          )}
        </div>
      </section>

      <CtaBanner
        heading="Want a Brighter Smile Today?"
        subheading="Take our free quiz to find your perfect whitening solution in 60 seconds."
        ctaText="Take the Free Quiz"
        ctaHref="/smile-quiz"
        secondaryText="See Top Products"
        secondaryHref="/teeth-whitening"
      />
    </Layout>
  );
}

export async function getStaticProps({ params }) {
  const page = parseInt(params.page, 10);
  const { posts, prevPage, nextPage } = await getPostsData(page);
  return {
    props: { posts, prevPage, nextPage },
    revalidate: 60,
  };
}

export async function getStaticPaths() {
  const allPosts = await getAllPostsPaginated();
  const paths = Object.keys(allPosts).map(
    (pageIndex) => `/posts/page/${parseInt(pageIndex, 10) + 1}`
  );
  return { paths, fallback: true };
}
