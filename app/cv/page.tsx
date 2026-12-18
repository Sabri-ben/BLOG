import Link from "next/link";
import Button from "@/components/Button";
import { getCVEntries, deleteCVEntry } from "@/lib/cv";
import { isLoggedIn } from "@/lib/auth";
import CVEntry from "@/components/CVEntry";

export const dynamic = "force-dynamic";

export default async function Page() {
  const entries = await getCVEntries();
  const admin = await isLoggedIn();

  const skills = [
    "C#",
    "TypeScript",
    "React",
    "Next.js",
    "PostgreSQL",
    "Docker",
    "Git",
    "Tailwind CSS",
  ];

  return (
    <div className="bg-slate-950 text-white min-h-screen">
      <section className="max-w-6xl mx-auto px-6 py-16">
        {/* EN-TÊTE */}

        <span
          className="text-blue-400 text-sm
          font-semibold tracking-widest"
        >
          À PROPOS DE MOI
        </span>

        <h1 className="text-5xl font-black mt-3 mb-10">
          Mon CV<span className="text-blue-400">.</span>
        </h1>

        {/* PROFIL */}

        <div
          className="bg-slate-900 border border-slate-800
          rounded-2xl p-8 flex flex-col md:flex-row
          items-center gap-8"
        >
          <div
            className="w-36 h-36 shrink-0 rounded-full
            bg-gradient-to-br from-blue-600 to-indigo-900
            border-4 border-slate-700
            flex items-center justify-center"
          >
            <span className="text-5xl font-black">MB</span>
          </div>

          <div>
            <h2 className="text-3xl font-bold">Étudiant à l&apos;ECAM</h2>

            <p className="text-blue-400 mt-2">
              3ème année Bachelier en option génie électrique
            </p>

            <p className="text-slate-400 mt-4 leading-relaxed">
              Passionné par la programmation, l&apos;informatique et les
              technologies innovantes. Toujours motivé pour développer de
              nouvelles compétences et réaliser de nouveaux projets.
            </p>

            <Link
              href="/portfolio"
              className="inline-block bg-blue-600
                hover:bg-blue-500 px-5 py-3 rounded-xl
                font-semibold mt-5"
            >
              Découvrir mes projets →
            </Link>
          </div>
        </div>

        {/* COMPÉTENCES */}

        <section className="mt-14">
          <h2 className="text-3xl font-bold mb-6">Compétences techniques</h2>

          <div className="flex flex-wrap gap-3">
            {skills.map((skill) => (
              <span
                key={skill}
                className="bg-slate-900 border border-slate-700
                  px-5 py-3 rounded-xl text-slate-300
                  hover:border-blue-400 hover:text-blue-400"
              >
                {skill}
              </span>
            ))}
          </div>
        </section>

        {/* FORMATIONS ET EXPÉRIENCES */}

        <section
          className="mt-16 border-t
          border-slate-800 pt-10"
        >
          <div
            className="flex flex-wrap items-center
            justify-between gap-5 mb-10"
          >
            <div>
              <span
                className="text-blue-400 text-sm
                tracking-widest font-semibold"
              >
                MON PARCOURS
              </span>

              <h2 className="text-3xl font-bold mt-2">
                Formations et expériences
              </h2>
            </div>

            {admin && (
              <Link
                href="/cv/new"
                className="bg-blue-600 hover:bg-blue-500
                  px-6 py-3 rounded-xl font-semibold"
              >
                + Ajouter une expérience
              </Link>
            )}
          </div>

          {/* CHRONOLOGIE */}

          <div
            className="border-l-2 border-blue-500/30
            ml-3 pl-8 space-y-8"
          >
            {entries.map((entry) => (
              <CVEntry
                key={entry.id}
                title={entry.title}
                employer={entry.employer}
                date={entry.date}
              >
                <p>{entry.description}</p>

                {admin && (
                  <div
                    className="flex flex-wrap gap-3 mt-6
                    pt-5 border-t border-slate-800"
                  >
                    <Link
                      href={`/cv/edit/${entry.id}`}
                      className="bg-slate-800 text-white
                        hover:bg-slate-700
                        px-4 py-2 rounded-lg"
                    >
                      Modifier
                    </Link>

                    <form action={deleteCVEntry.bind(null, entry.id)}>
                      <Button
                        type="submit"
                        className="bg-red-500/10
                          text-red-400 border
                          border-red-500/30
                          px-4 py-2 rounded-lg
                          hover:bg-red-600 hover:text-white"
                      >
                        Supprimer
                      </Button>
                    </form>
                  </div>
                )}
              </CVEntry>
            ))}
          </div>

          {/* AUCUNE EXPÉRIENCE */}

          {entries.length === 0 && (
            <div
              className="border border-dashed
              border-slate-700 rounded-2xl
              p-12 text-center"
            >
              <h3 className="text-xl font-bold">
                Aucune expérience pour le moment
              </h3>

              <p className="text-slate-400 mt-3">
                Mes formations et expériences apparaîtront ici.
              </p>
            </div>
          )}
        </section>
      </section>
    </div>
  );
}
