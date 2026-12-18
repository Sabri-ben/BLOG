import Link from "next/link";
import Field from "@/components/Field";
import Button from "@/components/Button";
import { getCVEntry, editCVEntry } from "@/lib/cv";
import { requireUser } from "@/lib/auth";
import { notFound } from "next/navigation";

type PageProps = {
  params: Promise<{ id: string }>;
};

export default async function Page(props: PageProps) {
  await requireUser();

  const { id } = await props.params;
  const entry = await getCVEntry(id);

  if (!entry) {
    notFound();
  }

  return (
    <div className="min-h-screen bg-slate-950 text-white px-6 py-16">
      <div className="max-w-3xl mx-auto">
        <Link href="/cv" className="text-slate-400 hover:text-blue-400">
          ← Retour au CV
        </Link>

        <p className="text-blue-400 text-sm tracking-widest mt-8">
          MON PARCOURS
        </p>

        <h1 className="text-4xl font-black mt-3">Modifier une expérience</h1>

        <p className="text-slate-400 mt-3 mb-8">
          Modifiez votre expérience académique ou professionnelle.
        </p>

        <div
          className="bg-slate-900 border border-slate-800
          rounded-2xl p-8 shadow-xl"
        >
          <form action={editCVEntry} className="flex flex-col gap-6">
            <input type="hidden" name="id" value={entry.id} />

            <Field
              label="Titre de l'expérience"
              name="title"
              defaultValue={entry.title}
              required
            />

            <Field
              label="Employeur ou établissement"
              name="employer"
              defaultValue={entry.employer}
              required
            />

            <Field
              label="Période"
              name="date"
              defaultValue={entry.date}
              required
            />

            <label className="flex flex-col gap-2 text-sm">
              Description
              <textarea
                name="description"
                defaultValue={entry.description}
                rows={6}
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
                href="/cv"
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
