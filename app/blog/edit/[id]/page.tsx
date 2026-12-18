import Link from "next/link";
import Field from "@/components/Field";
import Button from "@/components/Button";
import { getPost, editPost } from "@/lib/blog";
import { requireUser } from "@/lib/auth";
import { notFound } from "next/navigation";

type PageProps = {
  params: Promise<{ id: string }>;
};

export default async function Page(props: PageProps) {
  await requireUser();

  const { id } = await props.params;
  const post = await getPost(id);

  if (!post) {
    notFound();
  }

  return (
    <div className="min-h-screen bg-slate-950 text-white px-6 py-16">
      <div className="max-w-3xl mx-auto">
        <Link href="/blog" className="text-slate-400 hover:text-blue-400">
          ← Retour au blog
        </Link>

        <p className="text-blue-400 text-sm tracking-widest mt-8">
          MON JOURNAL
        </p>

        <h1 className="text-4xl font-black mt-3">Modifier l&apos;article</h1>

        <p className="text-slate-400 mt-3 mb-8">
          Modifiez votre article et partagez vos connaissances.
        </p>

        <div
          className="bg-slate-900 border border-slate-800
          rounded-2xl p-8 shadow-xl"
        >
          <form action={editPost} className="flex flex-col gap-6">
            <input type="hidden" name="id" value={post.id} />

            <Field
              label="Titre de l'article"
              name="title"
              defaultValue={post.title}
              required
            />

            <label className="flex flex-col gap-2 text-sm">
              Contenu de l&apos;article
              <textarea
                name="content"
                defaultValue={post.content}
                rows={12}
                className="bg-slate-950 border border-slate-700
                  rounded-xl p-4 text-white resize-y"
                required
              />
            </label>

            <div
              className="flex flex-wrap gap-4
              border-t border-slate-800 pt-6"
            >
              <Button type="submit">Enregistrer les modifications →</Button>

              <Link
                href="/blog"
                className="border border-slate-700 rounded-xl
                  px-6 py-3 hover:bg-slate-800"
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
