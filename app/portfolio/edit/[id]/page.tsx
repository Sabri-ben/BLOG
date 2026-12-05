import Link from "next/link"
import Field from "@/components/Field"
import Button from "@/components/Button"
import { getProject, editProject } from "@/lib/portfolio"
import { requireAdmin } from "@/lib/auth"
import { notFound } from "next/navigation"

type PageProps = {
  params: Promise<{ id: string }>
}

export default async function Page(props: PageProps) {

  await requireAdmin()

  const { id } = await props.params
  const project = await getProject(id)

  if (!project) {
    notFound()
  }

  return (
    <div className="min-h-screen bg-slate-950 text-white px-6 py-16">

      <div className="max-w-3xl mx-auto">

        <Link
          href="/portfolio"
          className="text-slate-400 hover:text-blue-400"
        >
          ← Retour aux projets
        </Link>

        <h1 className="text-4xl font-black mt-8 mb-4">
          Modifier le projet
        </h1>

        <p className="text-slate-400 mb-8">
          Modifiez les informations de votre projet.
        </p>

        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-8 shadow-xl">

          <form action={editProject} className="flex flex-col gap-6">

            <input
              type="hidden"
              name="id"
              value={project.id}
            />

            <Field
              label="Titre du projet"
              name="title"
              defaultValue={project.title}
              required
            />

            <label className="flex flex-col gap-2 text-sm">

              Description du projet

              <textarea
                name="description"
                defaultValue={project.description}
                rows={6}
                className="bg-slate-950 border border-slate-700 rounded-xl p-4 text-white resize-y"
                required
              />

            </label>

            <Field
              label="Lien du projet (facultatif)"
              name="url"
              type="url"
              defaultValue={project.url ?? ""}
            />

            <div className="flex flex-wrap gap-4 border-t border-slate-800 pt-6">

              <Button type="submit">
                Enregistrer les modifications
              </Button>

              <Link
                href="/portfolio"
                className="border border-slate-700 rounded-xl px-6 py-3 hover:bg-slate-800"
              >
                Annuler
              </Link>

            </div>

          </form>

        </div>

      </div>

    </div>
  )
}