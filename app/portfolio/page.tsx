import Link from "next/link";
import { getProjects, deleteProject } from "@/lib/portfolio";
import Button from "@/components/Button";
import { isLoggedIn } from "@/lib/auth";

export const dynamic = "force-dynamic";

export default async function Page() {
  const projects = await getProjects();
  const admin = await isLoggedIn();

  return (
    <div className="bg-slate-950 text-white min-h-screen">
      <section className="max-w-7xl mx-auto px-6 py-16">
        {/* EN-TÊTE */}

        <div
          className="flex flex-wrap items-center
          justify-between gap-6 mb-12"
        >
          <div>
            <span
              className="text-blue-400 text-sm
              font-semibold tracking-widest"
            >
              MES RÉALISATIONS
            </span>

            <h1 className="text-5xl font-black mt-3">
              Mes projets<span className="text-blue-400">.</span>
            </h1>

            <p className="text-slate-400 mt-4 text-lg">
              Découvrez mes projets académiques et personnels.
            </p>
          </div>

          {admin && (
            <Link
              href="/portfolio/new"
              className="bg-blue-600 hover:bg-blue-500
                px-6 py-3 rounded-xl font-semibold
                shadow-lg shadow-blue-600/20"
            >
              + Nouveau projet
            </Link>
          )}
        </div>

        {/* COMPTEUR DE PROJETS */}

        <div className="border-t border-slate-800 pt-8 mb-8">
          <p className="text-slate-400">
            <span className="text-blue-400 font-bold">{projects.length}</span>{" "}
            {projects.length > 1 ? "projets" : "projet"}
          </p>
        </div>

        {/* LISTE DES PROJETS */}

        <div
          className="grid grid-cols-1
          md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {projects.map((project, index) => (
            <article
              key={project.id}
              className="bg-slate-900 border border-slate-800
                rounded-2xl overflow-hidden
                hover:border-blue-500/50
                hover:-translate-y-2 transition-all
                shadow-xl flex flex-col"
            >
              {/* ILLUSTRATION */}

              <div
                className="h-52 bg-gradient-to-br
                from-blue-950 via-slate-900 to-indigo-950
                flex items-center justify-center relative"
              >
                <span
                  className="absolute top-4 left-4
                  bg-slate-950/60 border border-slate-700
                  px-3 py-1 rounded-full text-xs text-blue-300"
                >
                  PROJET {String(index + 1).padStart(2, "0")}
                </span>

                <div
                  className="text-7xl font-mono
                  font-bold text-blue-400"
                >
                  {"{ }"}
                </div>
              </div>

              {/* CONTENU DU PROJET */}

              <div className="p-6 flex flex-col flex-1">
                <h2 className="text-2xl font-bold break-words">
                  {project.title}
                </h2>

                <p
                  className="text-slate-400 mt-4
                  leading-relaxed whitespace-pre-wrap
                  break-words flex-1"
                >
                  {project.description}
                </p>

                {/* LIEN DU PROJET */}

                {project.url && /^https?:\/\//i.test(project.url) && (
                  <div className="mt-6">
                    <a
                      href={project.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-block bg-blue-600
                          hover:bg-blue-500 text-white
                          px-5 py-3 rounded-xl font-semibold"
                    >
                      Voir le projet ↗
                    </a>
                  </div>
                )}

                {/* BOUTONS ADMINISTRATEUR */}

                {admin && (
                  <div
                    className="flex flex-wrap gap-3
                    mt-6 pt-5 border-t border-slate-800"
                  >
                    <Link
                      href={`/portfolio/edit/${project.id}`}
                      className="bg-slate-800 hover:bg-slate-700
                        border border-slate-700 text-white
                        px-4 py-2 rounded-lg"
                    >
                      Modifier
                    </Link>

                    <form action={deleteProject.bind(null, project.id)}>
                      <Button
                        type="submit"
                        className="bg-red-500/10 text-red-400
                          border border-red-500/30
                          px-4 py-2 rounded-lg
                          hover:bg-red-600 hover:text-white"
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

        {/* AUCUN PROJET */}

        {projects.length === 0 && (
          <div
            className="border border-dashed
            border-slate-700 rounded-2xl p-16 text-center"
          >
            <div className="text-5xl mb-5">💻</div>

            <h2 className="text-2xl font-bold">Aucun projet pour le moment</h2>

            <p className="text-slate-400 mt-3">
              Mes futurs projets apparaîtront ici.
            </p>
          </div>
        )}
      </section>
    </div>
  );
}
