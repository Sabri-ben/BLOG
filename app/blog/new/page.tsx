import Link from "next/link";
import Field from "@/components/Field";
import Button from "@/components/Button";
import { createPost } from "@/lib/blog";
import { requireUser } from "@/lib/auth";

export default async function Page() {
  await requireUser();

  return (
    <div
      className="min-h-screen bg-slate-950
      text-white px-6 py-16"
    >
      <div className="max-w-3xl mx-auto">
        <Link href="/blog" className="text-slate-400 hover:text-blue-400">
          ← Retour au blog
        </Link>

        <p
          className="text-blue-400 text-sm
          tracking-widest font-semibold mt-8"
        >
          MON JOURNAL
        </p>

        <h1 className="text-4xl font-black mt-3">Créer un nouvel article</h1>

        <p className="text-slate-400 mt-3 mb-8">
          Partagez vos réflexions, connaissances et expériences.
        </p>

        <div
          className="bg-slate-900 border
          border-slate-800 rounded-2xl p-8 shadow-xl"
        >
          <form action={createPost} className="flex flex-col gap-6">
            <Field
              label="Titre de l'article"
              name="title"
              placeholder="Saisissez le titre de votre article"
              required
            />

            <label
              className="flex flex-col gap-2
              text-sm font-medium"
            >
              Contenu de l&apos;article
              <textarea
                name="content"
                rows={12}
                placeholder="Commencez à rédiger votre article..."
                className="bg-slate-950 border
                  border-slate-700 rounded-xl p-4
                  text-white focus:border-blue-500
                  outline-none resize-y"
                required
              />
            </label>

            <div
              className="flex flex-wrap gap-4
              border-t border-slate-800 pt-6"
            >
              <Button type="submit">Publier l&apos;article →</Button>

              <Link
                href="/blog"
                className="border border-slate-700
                  rounded-xl px-6 py-3
                  hover:bg-slate-800"
              >
                Annuler
              </Link>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
