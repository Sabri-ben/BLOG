import Link from "next/link";
import Field from "@/components/Field";
import { login } from "@/lib/auth";

type PageProps = {
  searchParams: Promise<{ error?: string }>;
};

export default async function Page(props: PageProps) {
  const { error } = await props.searchParams;

  return (
    <div
      className="min-h-screen bg-slate-950 text-white
      flex items-center justify-center px-6 py-16"
    >
      <div className="w-full max-w-md">
        {/* LOGO */}

        <div className="text-center mb-8">
          <Link href="/" className="text-4xl font-black">
            Mon<span className="text-blue-400">Blog</span>
          </Link>

          <p className="text-slate-400 mt-3">
            Votre espace numérique personnel.
          </p>
        </div>

        {/* LOGIN CARD */}

        <div
          className="bg-slate-900 border border-slate-800
          rounded-3xl p-8 shadow-2xl"
        >
          <h1 className="text-3xl font-bold">Bienvenue</h1>

          <p className="text-slate-400 mt-2 mb-8">
            Connectez-vous à votre compte.
          </p>

          {/* ERROR MESSAGE */}

          {error === "1" && (
            <div
              className="bg-red-500/10 border
              border-red-500/30 text-red-400
              rounded-xl p-4 mb-6 text-sm"
            >
              Nom d&apos;utilisateur ou mot de passe incorrect.
            </div>
          )}

          {/* FORM */}

          <form action={login} className="flex flex-col gap-6">
            <Field
              label="Nom d'utilisateur"
              name="login"
              type="text"
              placeholder="Saisissez votre nom d'utilisateur"
              autoComplete="username"
              className="flex flex-col gap-2
                text-sm font-medium text-slate-300"
              inputClassName="w-full bg-slate-950
                border border-slate-700 rounded-xl
                p-3 text-white focus:border-blue-500"
              required
            />

            <Field
              label="Mot de passe"
              name="password"
              type="password"
              placeholder="Saisissez votre mot de passe"
              autoComplete="current-password"
              className="flex flex-col gap-2
                text-sm font-medium text-slate-300"
              inputClassName="w-full bg-slate-950
                border border-slate-700 rounded-xl
                p-3 text-white focus:border-blue-500"
              required
            />

            <button
              type="submit"
              className="bg-blue-600 hover:bg-blue-500
                text-white font-semibold rounded-xl
                py-3 shadow-lg shadow-blue-600/20"
            >
              Se connecter →
            </button>
          </form>

          <div
            className="border-t border-slate-800
            mt-8 pt-6 text-center"
          >
            <p className="text-slate-400 text-sm">
              Vous n&apos;avez pas de compte ?{" "}
              <Link
                href="/register"
                className="text-blue-400 font-semibold
                  hover:text-blue-300"
              >
                Inscription
              </Link>
            </p>
          </div>
        </div>

        <div className="text-center mt-8">
          <Link
            href="/"
            className="text-slate-500
              hover:text-blue-400 text-sm"
          >
            ← Retour à l&apos;accueil
          </Link>
        </div>
      </div>
    </div>
  );
}
