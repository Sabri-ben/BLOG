import Link from "next/link";

export default function Footer() {
  return (
    <footer
      className="bg-slate-950 text-slate-400
      border-t border-slate-800"
    >
      <div
        className="max-w-7xl mx-auto px-6 py-12
        grid grid-cols-1 md:grid-cols-3 gap-10"
      >
        <div>
          <h2 className="text-2xl font-black text-white">
            Mon<span className="text-blue-400">Blog</span>
          </h2>

          <p className="mt-4 text-sm leading-relaxed">
            Étudiant en ingénierie passionné par la programmation, la
            technologie et l&apos;innovation.
          </p>
        </div>

        <div>
          <h3 className="text-white font-semibold mb-4">Liens rapides</h3>

          <ul className="flex flex-col gap-3 text-sm">
            <li>
              <Link href="/" className="hover:text-blue-400">
                Accueil
              </Link>
            </li>

            <li>
              <Link href="/cv" className="hover:text-blue-400">
                Mon CV
              </Link>
            </li>

            <li>
              <Link href="/blog" className="hover:text-blue-400">
                Blog
              </Link>
            </li>

            <li>
              <Link href="/portfolio" className="hover:text-blue-400">
                Mes projets
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="text-white font-semibold mb-4">
            Technologies utilisées
          </h3>

          <div className="flex flex-wrap gap-2">
            {[
              "Next.js",
              "TypeScript",
              "Tailwind CSS",
              "PostgreSQL",
              "Docker",
            ].map((tech) => (
              <span
                key={tech}
                className="bg-slate-900 border border-slate-800
                  rounded-lg px-3 py-1 text-xs"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>
      </div>

      <div
        className="border-t border-slate-800
        px-6 py-6 text-center text-sm"
      >
        <p>© 2026 MonBlog Tous droits réservés.</p>

        <p className="text-slate-500 mt-2">
          Conçu et développé dans le cadre du projet TechnoWeb.
        </p>
      </div>
    </footer>
  );
}
