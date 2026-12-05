import Link from "next/link"
import Field from "@/components/Field"
import Button from "@/components/Button"
import { createCVEntry } from "@/lib/cv"
import { requireAdmin } from "@/lib/auth"

export default async function Page() {

  await requireAdmin()

  return (
    <div className="min-h-screen bg-slate-950 text-white px-6 py-16">

      <div className="max-w-3xl mx-auto">

        <Link href="/cv"
          className="text-slate-400 hover:text-blue-400">
          ← Retour au CV
        </Link>

        <p className="text-blue-400 text-sm tracking-widest mt-8">
          MON PARCOURS
        </p>

        <h1 className="text-4xl font-black mt-3">
          Ajouter une expérience
        </h1>

        <p className="text-slate-400 mt-3 mb-8">
          Complétez votre parcours académique et professionnel.
        </p>

        <div className="bg-slate-900 border border-slate-800
          rounded-2xl p-8 shadow-xl">

          <form action={createCVEntry}
            className="flex flex-col gap-6">

            <Field
              label="Titre de l'expérience"
              name="title"
              placeholder="Ingénierie informatique"
              required
            />

            <Field
              label="Employeur ou établissement"
              name="employer"
              placeholder="Université ou entreprise"
              required
            />

            <Field
              label="Période"
              name="date"
              placeholder="2025 - 2027"
              required
            />

            <label className="flex flex-col gap-2 text-sm">

              Description

              <textarea
                name="description"
                rows={6}
                placeholder="Décrivez votre expérience..."
                className="bg-slate-950 border border-slate-700
                  rounded-xl p-4 text-white resize-y"
                required
              />

            </label>

            <div className="flex flex-wrap gap-4
              border-t border-slate-800 pt-6">

              <Button type="submit">
                Ajouter une expérience →
              </Button>

              <Link href="/cv"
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