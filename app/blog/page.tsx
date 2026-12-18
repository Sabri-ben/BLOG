import Link from "next/link";
import Button from "@/components/Button";
import { getPosts, deletePost } from "@/lib/blog";
import { isLoggedIn } from "@/lib/auth";

export const dynamic = "force-dynamic";

export default async function Page() {
  const posts = await getPosts();
  const admin = await isLoggedIn();

  return (
    <div className="bg-slate-950 text-white min-h-screen">
      <section className="max-w-7xl mx-auto px-6 py-16">
        {/* HEADER */}

        <div
          className="flex flex-wrap items-center
          justify-between gap-6 mb-12"
        >
          <div>
            <span
              className="text-blue-400 text-sm
              font-semibold tracking-widest"
            >
              MON JOURNAL
            </span>

            <h1 className="text-5xl font-black mt-3">
              Mon blog<span className="text-blue-400">.</span>
            </h1>

            <p className="text-slate-400 mt-4 text-lg">
              Mes réflexions, expériences et découvertes dans le monde de la
              technologie.
            </p>
          </div>

          {admin && (
            <Link
              href="/blog/new"
              className="bg-blue-600 hover:bg-blue-500
                text-white px-6 py-3 rounded-xl
                font-semibold shadow-lg shadow-blue-600/20"
            >
              + Nouvel article
            </Link>
          )}
        </div>

        <div className="border-t border-slate-800 pt-10">
          {/* ARTICLES */}

          <div
            className="grid grid-cols-1
            md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {posts.map((post) => (
              <article
                key={post.id}
                className="bg-slate-900 border border-slate-800
                  rounded-2xl overflow-hidden
                  hover:border-blue-500/50
                  hover:-translate-y-1 transition-all
                  flex flex-col"
              >
                <div
                  className="h-40 bg-gradient-to-br
                  from-blue-950 via-slate-900 to-indigo-950
                  flex items-center justify-center"
                >
                  <span
                    className="text-6xl font-mono
                    font-bold text-blue-400"
                  >
                    {"</>"}
                  </span>
                </div>

                <div className="p-6 flex flex-col flex-1">
                  <span
                    className="text-blue-400 text-xs
                    uppercase tracking-widest"
                  >
                    Article
                  </span>

                  <Link href={`/blog/${post.id}`}>
                    <h2
                      className="text-2xl font-bold mt-3
                      hover:text-blue-400 break-words"
                    >
                      {post.title}
                    </h2>
                  </Link>

                  <p
                    className="text-slate-400 mt-4
                    line-clamp-3 leading-relaxed break-words"
                  >
                    {post.content}
                  </p>

                  <Link
                    href={`/blog/${post.id}`}
                    className="text-blue-400 font-semibold
                      mt-6 hover:text-blue-300"
                  >
                    Lire l&apos;article →
                  </Link>

                  {admin && (
                    <div
                      className="flex gap-3 mt-6 pt-5
                      border-t border-slate-800"
                    >
                      <Link
                        href={`/blog/edit/${post.id}`}
                        className="bg-slate-800 hover:bg-slate-700
                          border border-slate-700
                          px-4 py-2 rounded-lg text-sm"
                      >
                        Modifier
                      </Link>

                      <form action={deletePost.bind(null, post.id)}>
                        <Button
                          type="submit"
                          className="bg-red-500/10 text-red-400
                            border border-red-500/30 rounded-lg
                            px-4 py-2 text-sm hover:bg-red-600
                            hover:text-white"
                        >
                          Supprimer
                        </Button>
                      </form>
                    </div>
                  )}
                </div>
              </article>
            ))}
          </div>

          {/* EMPTY STATE */}

          {posts.length === 0 && (
            <div
              className="border border-dashed
              border-slate-700 rounded-2xl p-16 text-center"
            >
              <div className="text-5xl mb-5">📝</div>

              <h2 className="text-2xl font-bold">
                Aucun article pour le moment
              </h2>

              <p className="text-slate-400 mt-3">
                De nouveaux articles seront bientôt disponibles.
              </p>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
