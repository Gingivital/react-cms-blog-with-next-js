import { useRouter } from "next/router";
import ErrorPage from "next/error";
import Head from "next/head";
import Link from "next/link";

import Layout from "@/components/layout";
import CtaBanner from "@/components/cta-banner";
import { getAllPostsPaginated, getPost } from "@/lib/api";

export default function Post({ post }) {
  const router = useRouter();
  if (!router.isFallback && !post?.slug) {
    return <ErrorPage statusCode={404} />;
  }

  if (router.isFallback) {
    return (
      <Layout>
        <div className="container mx-auto px-5 py-20 text-center text-gray-400">Loading…</div>
      </Layout>
    );
  }

  const authorName = post.author
    ? `${post.author.first_name} ${post.author.last_name}`
    : "SmileComeback";

  return (
    <Layout>
      <Head>
        <title>{post.seo_title || post.title} | SmileComeback</title>
        <meta name="description" content={post.meta_description} />
        <meta property="og:image" content={post.featured_image} />
        <meta property="og:title" content={post.seo_title || post.title} />
      </Head>

      <article>
        {/* Article hero */}
        <div className="hero-gradient py-14 px-5">
          <div className="container mx-auto max-w-3xl">
            {/* Categories */}
            {post.categories && post.categories.length > 0 && (
              <div className="flex flex-wrap gap-2 mb-4">
                {post.categories.map(({ name, slug }) => (
                  <Link href={`/posts/category/${slug}`} key={slug}>
                    <a className="bg-brand-100 text-brand-700 text-xs font-semibold px-3 py-1 rounded-full hover:bg-brand-200 transition-colors">
                      {name}
                    </a>
                  </Link>
                ))}
              </div>
            )}

            <h1 className="text-3xl md:text-5xl font-extrabold text-gray-900 leading-tight mb-6">
              {post.title}
            </h1>

            {/* Meta */}
            <div className="flex flex-wrap items-center gap-4 text-sm text-gray-500">
              {post.author && (
                <div className="flex items-center gap-2">
                  {post.author.profile_image && (
                    <img
                      src={post.author.profile_image}
                      alt={authorName}
                      className="w-8 h-8 rounded-full object-cover"
                    />
                  )}
                  <span className="font-medium text-gray-700">{authorName}</span>
                </div>
              )}
              {post.published && (
                <span>
                  {new Date(post.published).toLocaleDateString("en-US", {
                    year: "numeric",
                    month: "long",
                    day: "numeric",
                  })}
                </span>
              )}
            </div>
          </div>
        </div>

        {/* Cover image */}
        {post.featured_image && (
          <div className="container mx-auto max-w-3xl px-5 -mt-4 mb-10">
            <img
              src={post.featured_image}
              alt={post.title}
              className="w-full rounded-2xl shadow-medium object-cover max-h-96"
            />
          </div>
        )}

        {/* Body */}
        <div className="container mx-auto max-w-3xl px-5 pb-16">
          <div
            className="prose prose-lg prose-gray max-w-none prose-headings:font-bold prose-headings:text-gray-900 prose-a:text-brand-600 prose-a:no-underline hover:prose-a:underline"
            dangerouslySetInnerHTML={{ __html: post.body }}
          />

          {/* Author card */}
          {post.author && (
            <div className="mt-12 border-t border-gray-100 pt-8 flex items-start gap-4">
              {post.author.profile_image && (
                <img
                  src={post.author.profile_image}
                  alt={authorName}
                  className="w-14 h-14 rounded-full object-cover flex-shrink-0"
                />
              )}
              <div>
                <p className="text-xs font-semibold text-gray-400 uppercase tracking-wide mb-1">Written by</p>
                <p className="font-bold text-gray-900">{authorName}</p>
                {post.author.bio && (
                  <p className="text-sm text-gray-500 mt-1">{post.author.bio}</p>
                )}
              </div>
            </div>
          )}

          {/* Back to blog */}
          <div className="mt-10">
            <Link href="/posts">
              <a className="text-brand-600 font-semibold text-sm hover:text-brand-700 transition-colors inline-flex items-center gap-1">
                ← Back to all articles
              </a>
            </Link>
          </div>
        </div>
      </article>

      <CtaBanner
        heading="Want a Whiter Smile?"
        subheading="Take our free quiz to find the exact whitening solution for your teeth."
        ctaText="Take the Free Quiz"
        ctaHref="/smile-quiz"
        secondaryText="See Top Products"
        secondaryHref="/teeth-whitening"
      />
    </Layout>
  );
}

export async function getStaticProps({ params }) {
  const post = await getPost(params.slug);
  return { props: { post } };
}

export async function getStaticPaths() {
  const allPosts = await getAllPostsPaginated(100);
  const paths = Object.entries(allPosts).reduce((res, [, posts]) => {
    const pagePaths = posts.map((post) => `/posts/${post.slug}`);
    return [...res, ...pagePaths];
  }, []);
  return { paths, fallback: true };
}
