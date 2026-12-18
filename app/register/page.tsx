import Link from "next/link";
import Field from "@/components/Field";
import { register } from "@/lib/auth";

export default function Page() {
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
            Rejoignez mon univers numérique.
          </p>
        </div>

        {/* REGISTER CARD */}

        <div
          className="bg-slate-900 border border-slate-800
          rounded-3xl p-8 shadow-2xl"
        >
          <h1 className="text-3xl font-bold">Créer un compte</h1>

          <p className="text-slate-400 mt-2 mb-8">
            Commencez par créer votre compte.
          </p>

          {/* FORM */}

          <form action={register} className="flex flex-col gap-6">
            <Field
              label="Nom d'utilisateur"
              name="login"
              type="text"
              placeholder="Choisissez un nom d'utilisateur"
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
              placeholder="Choisissez un mot de passe"
              autoComplete="new-password"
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
              Créer un compte →
            </button>
          </form>

          <div
            className="border-t border-slate-800
            mt-8 pt-6 text-center"
          >
            <p className="text-slate-400 text-sm">
              Vous avez déjà un compte ?{" "}
              <Link
                href="/login"
                className="text-blue-400 font-semibold
                  hover:text-blue-300"
              >
                Se connecter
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
