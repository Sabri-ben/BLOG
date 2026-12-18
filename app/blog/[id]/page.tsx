import Link from "next/link";
import { getPost } from "@/lib/blog";
import { notFound } from "next/navigation";

export const dynamic = "force-dynamic";

type PageProps = {
  params: Promise<{ id: string }>;
};

export default async function Page(props: PageProps) {
  const { id } = await props.params;
  const post = await getPost(id);

  if (!post) {
    notFound();
  }

  return (
    <div className="bg-slate-950 text-white min-h-screen">
      <article className="max-w-4xl mx-auto px-6 py-16">
        {/* BACK BUTTON */}

        <Link
          href="/blog"
          className="inline-flex items-center gap-2
            text-slate-400 hover:text-blue-400
            font-medium mb-10"
        >
          ← Retour au blog
        </Link>

        {/* ARTICLE HEADER */}

        <div className="mb-10">
          <span
            className="text-blue-400 text-sm
            font-semibold tracking-widest uppercase"
          >
            Mon journal / Article
          </span>

          <h1
            className="text-4xl md:text-6xl
            font-black leading-tight mt-5 break-words"
          >
            {post.title}
          </h1>

          <div className="flex items-center gap-4 mt-8">
            <div
              className="w-12 h-12 rounded-full
              bg-blue-600 flex items-center
              justify-center font-bold text-xl"
            >
              M
            </div>

            <div>
              <p className="font-semibold">MonBlog</p>

              <p className="text-sm text-slate-400">Étudiant en ingénierie</p>
            </div>
          </div>
        </div>

        {/* ARTICLE COVER */}

        <div
          className="h-52 md:h-72 rounded-2xl
          bg-gradient-to-br from-blue-950
          via-slate-900 to-indigo-950
          border border-slate-800
          flex items-center justify-center mb-12"
        >
          <span
            className="text-7xl md:text-9xl
            font-mono font-bold text-blue-400"
          >
            {"</>"}
          </span>
        </div>

        {/* ARTICLE CONTENT */}

        <div
          className="text-lg text-slate-300
          leading-loose whitespace-pre-wrap
          break-words"
        >
          {post.content}
        </div>

        {/* ARTICLE FOOTER */}

        <div
          className="border-t border-slate-800
          mt-16 pt-8 flex flex-wrap
          justify-between items-center gap-4"
        >
          <p className="text-slate-400">Merci pour votre lecture !</p>

          <Link
            href="/blog"
            className="bg-blue-600 hover:bg-blue-500
              px-6 py-3 rounded-xl font-semibold"
          >
            Découvrir d&apos;autres articles →
          </Link>
        </div>
      </article>
    </div>
  );
}
