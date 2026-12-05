import Link from "next/link"
import Field from "@/components/Field"
import Button from "@/components/Button"
import { createProject } from "@/lib/portfolio"
import { requireAdmin } from "@/lib/auth"

export default async function Page() {

  await requireAdmin()

  return (
    <div className="min-h-screen bg-slate-950 text-white px-6 py-16">

      <div className="max-w-3xl mx-auto">

        <Link href="/portfolio"
          className="text-slate-400 hover:text-blue-400">
          ← Retour aux projets
        </Link>

        <p className="text-blue-400 text-sm tracking-widest mt-8">
          MES RÉALISATIONS
        </p>

        <h1 className="text-4xl font-black mt-3">
          Créer un nouveau projet
        </h1>

        <p className="text-slate-400 mt-3 mb-8">
          Présentez vos dernières réalisations.
        </p>

        <div className="bg-slate-900 border border-slate-800
          rounded-2xl p-8 shadow-xl">

          <form action={createProject}
            className="flex flex-col gap-6">

            <Field
              label="Titre du projet"
              name="title"
              placeholder="Saisissez le titre du projet"
              required
            />

            <label className="flex flex-col gap-2 text-sm">

              Description du projet

              <textarea
                name="description"
                rows={6}
                placeholder="Décrivez votre projet..."
                className="bg-slate-950 border border-slate-700
                  rounded-xl p-4 text-white resize-y"
                required
              />

            </label>

            <Field
              label="Lien du projet (facultatif)"
              name="url"
              type="url"
              placeholder="https://github.com/..."
            />

            <div className="flex flex-wrap gap-4
              border-t border-slate-800 pt-6">

              <Button type="submit">
                Ajouter le projet →
              </Button>

              <Link href="/portfolio"
                className="border border-slate-700 rounded-xl
                  px-6 py-3 hover:bg-slate-800">
                Annuler
              </Link>

            </div>

          </form>

        </div>

      </div>

    </div>
  )
}