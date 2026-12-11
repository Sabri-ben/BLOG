import Link from "next/link"

export default function Page() {

  const skills = [
    "Next.js",
    "TypeScript",
    "React",
    "C#",
    "PostgreSQL",
    "Docker",
    "Git",
    "Tailwind CSS"
  ]

  return (
    <div className="bg-slate-950 text-white min-h-screen">

      {/* HERO SECTION */}

      <section className="max-w-7xl mx-auto px-6 py-24
        grid md:grid-cols-2 items-center gap-16">

        <div>

          <span className="inline-block px-4 py-2
            rounded-full bg-blue-500/10 text-blue-400
            border border-blue-500/20 text-sm mb-6">

            Étudiant en ingénierie

          </span>

          <h1 className="text-5xl md:text-7xl
            font-black leading-tight tracking-tight">

            Bienvenue sur
            <br />

            <span className="text-transparent bg-clip-text
              bg-gradient-to-r from-blue-400 to-cyan-300">

              MonBlog.

            </span>

          </h1>

          <p className="text-slate-400 text-lg
            max-w-xl mt-6 leading-relaxed">

            Passionné par l&apos;informatique, la programmation et les nouvelles technologies. Bienvenue sur mon site personnel.

          </p>

          <div className="flex flex-wrap gap-4 mt-8">

            <Link
              href="/portfolio"
              className="bg-blue-600 hover:bg-blue-500
                px-6 py-3 rounded-xl font-semibold
                shadow-lg shadow-blue-600/25"
            >
              Découvrir mes projets →
            </Link>

            <Link
              href="/cv"
              className="border border-slate-700
                hover:border-blue-400 px-6 py-3
                rounded-xl font-semibold"
            >
              Consulter mon CV
            </Link>

          </div>

        </div>

        {/* CODE ILLUSTRATION */}

        <div className="bg-slate-900 rounded-2xl
          border border-slate-800 shadow-2xl overflow-hidden">

          <div className="flex items-center gap-2
            bg-slate-800 px-5 py-4">

            <span className="w-3 h-3 rounded-full bg-red-400" />
            <span className="w-3 h-3 rounded-full bg-yellow-400" />
            <span className="w-3 h-3 rounded-full bg-green-400" />

            <span className="ml-4 text-slate-400 text-sm">
              developpeur.ts
            </span>

          </div>

          <div className="p-6 md:p-8 font-mono
            text-sm md:text-base leading-loose overflow-x-auto">

            <p className="text-purple-400">
              const developpeur = {"{"}
            </p>

            <p className="pl-5 text-blue-300">
              profil: <span className="text-green-400">
                &quot;Étudiant en ingénierie&quot;,
              </span>
            </p>

            <p className="pl-5 text-blue-300">
              passion: <span className="text-green-400">
                &quot;Technology&quot;,
              </span>
            </p>

            <p className="pl-5 text-blue-300">
              apprentissage: <span className="text-orange-400">
                true,
              </span>
            </p>

            <p className="pl-5 text-blue-300">
              motivation: <span className="text-orange-400">
                100
              </span>
            </p>

            <p className="text-purple-400">
              {"}"};
            </p>

            <p className="text-slate-500 mt-5">
              {"// Toujours apprendre. Toujours construire."}
            </p>

          </div>

        </div>

      </section>

      {/* DISCOVER SECTION */}

      <section className="max-w-7xl mx-auto px-6 py-16
        border-t border-slate-800">

        <p className="text-blue-400 font-semibold mb-2">
          DÉCOUVRIR
        </p>

        <h2 className="text-3xl font-bold mb-10">
          Découvrez mon univers
        </h2>

        <div className="grid md:grid-cols-3 gap-6">

          <Link href="/cv"
            className="bg-slate-900 border border-slate-800
              rounded-2xl p-8 hover:border-blue-500
              hover:-translate-y-2 transition-all">

            <div className="text-4xl mb-5">🎓</div>

            <h3 className="text-xl font-bold mb-3">
              Mon parcours
            </h3>

            <p className="text-slate-400">
              Découvrez mes formations, mes expériences et mes compétences.
            </p>

            <p className="text-blue-400 mt-5">
              Consulter mon CV →
            </p>

          </Link>

          <Link href="/portfolio"
            className="bg-slate-900 border border-slate-800
              rounded-2xl p-8 hover:border-blue-500
              hover:-translate-y-2 transition-all">

            <div className="text-4xl mb-5">💻</div>

            <h3 className="text-xl font-bold mb-3">
              Mes projets
            </h3>

            <p className="text-slate-400">
              Découvrez mes projets informatiques académiques et personnels.
            </p>

            <p className="text-blue-400 mt-5">
              Voir les projets →
            </p>

          </Link>

          <Link href="/blog"
            className="bg-slate-900 border border-slate-800
              rounded-2xl p-8 hover:border-blue-500
              hover:-translate-y-2 transition-all">

            <div className="text-4xl mb-5">📝</div>

            <h3 className="text-xl font-bold mb-3">
              Mon blog
            </h3>

            <p className="text-slate-400">
              Articles sur la programmation, l&apos;ingénierie et mon apprentissage.
            </p>

            <p className="text-blue-400 mt-5">
              Lire les articles →
            </p>

          </Link>

        </div>

      </section>

      {/* SKILLS SECTION */}

      <section className="max-w-7xl mx-auto px-6 py-16
        border-t border-slate-800">

        <p className="text-blue-400 font-semibold mb-2">
          TECHNOLOGIES
        </p>

        <h2 className="text-3xl font-bold mb-8">
          Mes compétences techniques
        </h2>

        <div className="flex flex-wrap gap-3">

          {skills.map(skill => (

            <span
              key={skill}
              className="bg-slate-900 border border-slate-700
                text-slate-300 rounded-xl px-5 py-3
                hover:border-blue-400 hover:text-blue-400"
            >
              {skill}
            </span>

          ))}

        </div>

      </section>

    </div>
  )
}