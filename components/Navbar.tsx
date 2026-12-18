import Link from "next/link";
import { getCurrentUser, logout } from "@/lib/auth";

export default async function Navbar() {
  const user = await getCurrentUser();

  return (
    <nav
      className="sticky top-0 z-50 bg-slate-950/95
      backdrop-blur-md border-b border-slate-800"
    >
      <div
        className="max-w-7xl mx-auto px-6 py-5
        flex flex-wrap items-center justify-between gap-5"
      >
        <Link
          href="/"
          className="text-2xl font-black
          tracking-tight text-white"
        >
          Mon<span className="text-blue-400">Blog</span>
        </Link>

        <ul
          className="flex flex-wrap items-center gap-6
          text-sm font-medium text-slate-300"
        >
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

        <div className="flex flex-wrap items-center gap-4">
          {user ? (
            <>
              <span className="text-sm text-slate-300">
                Bonjour,{" "}
                <span className="text-blue-400 font-bold">{user.login}</span>
              </span>

              <form action={logout}>
                <button
                  type="submit"
                  className="border border-red-500/30
                    bg-red-500/10 text-red-400 rounded-lg
                    px-4 py-2 hover:bg-red-500 hover:text-white"
                >
                  Déconnexion
                </button>
              </form>
            </>
          ) : (
            <>
              <Link
                href="/login"
                className="text-sm text-slate-300 hover:text-white"
              >
                Connexion
              </Link>

              <Link
                href="/register"
                className="bg-blue-600 hover:bg-blue-500
                  text-white px-5 py-2 rounded-lg text-sm
                  font-semibold shadow-lg shadow-blue-600/20"
              >
                Inscription
              </Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}
