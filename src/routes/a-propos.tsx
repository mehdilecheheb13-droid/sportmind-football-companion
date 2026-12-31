import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, BarChart3, Bot, CalendarDays, GraduationCap, ListOrdered, Shield } from "lucide-react";
import { PageHeader, PageShell } from "@/components/site/common";

export const Route = createFileRoute("/a-propos")({
  head: () => ({
    meta: [
      { title: "À propos — SportMind AI" },
      { name: "description", content: "Objectif universitaire, fonctionnalités et technologies de SportMind AI, un prototype football en français avec données de démonstration." },
      { property: "og:title", content: "À propos — SportMind AI" },
      { property: "og:description", content: "Découvrez le projet, ses fonctionnalités et ses limites : données fictives, aucun résultat en direct ni modèle IA connecté." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: APropos,
});

const FEATURES = [
  { to: "/equipes", icon: Shield, title: "Équipes", text: "Fiches du Real Madrid, FC Barcelona, Manchester City, PSG et MC Alger, avec informations générales et statistiques fictives." },
  { to: "/matchs", icon: CalendarDays, title: "Matchs", text: "Calendrier et résultats fictifs, filtres par statut et par équipe, détails des rencontres." },
  { to: "/classements", icon: ListOrdered, title: "Classements", text: "Une ligue fictive de 12 clubs, avec tri des colonnes, points, différence de buts et forme." },
  { to: "/statistiques", icon: BarChart3, title: "Statistiques", text: "Cinq graphiques interactifs pour comparer les clubs et explorer leurs performances de démonstration." },
  { to: "/assistant", icon: Bot, title: "Assistant IA", text: "Un chatbot football à mots-clés, avec questions suggérées, saisie libre et effacement de la conversation." },
] as const;

function APropos() {
  return (
    <PageShell>
      <PageHeader eyebrow="Le projet" title="À propos" description="SportMind AI : découvrir le football à travers la donnée, dans un prototype universitaire entièrement en français." />
      <section className="panel p-6 sm:p-8">
        <h2 className="flex items-center gap-3 text-2xl font-bold"><GraduationCap className="size-6 shrink-0 text-pitch" /> Notre objectif</h2>
        <p className="mt-4 max-w-3xl leading-relaxed text-muted-foreground">
          SportMind AI rassemble les équipes, les matchs, les classements et les statistiques dans un tableau de bord accessible sur ordinateur et téléphone. Le projet illustre la présentation de données sportives et une interface conversationnelle, dans un cadre pédagogique universitaire.
        </p>
        <div className="mt-6 rounded-xl border border-warning/40 bg-warning/10 p-4 text-sm leading-relaxed">
          <strong className="text-warning">Données de démonstration — aucun résultat en direct.</strong>
          <p className="mt-2">Les matchs, scores, classements et statistiques sont fictifs. Ils ne représentent pas une saison réelle et ne sont pas mis à jour en direct.</p>
          <p className="mt-2">L’assistant utilise des règles simples fondées sur des mots-clés. Aucun modèle d’intelligence artificielle ni service de pronostics n’est connecté.</p>
        </div>
      </section>

      <section className="mt-10" aria-labelledby="fonctionnalites-title">
        <h2 id="fonctionnalites-title" className="text-2xl font-bold">Les fonctionnalités</h2>
        <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map((feature) => (
            <Link key={feature.to} to={feature.to} className="panel group p-5 transition-colors hover:border-primary/60">
              <feature.icon className="size-6 text-primary-glow" />
              <h3 className="mt-4 font-bold">{feature.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{feature.text}</p>
              <span className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-pitch">Découvrir <ArrowRight className="size-4" /></span>
            </Link>
          ))}
        </div>
      </section>

      <section className="panel mt-10 p-6 sm:p-8">
        <h2 className="text-2xl font-bold">Les technologies utilisées</h2>
        <dl className="mt-5 grid gap-5 sm:grid-cols-2">
          {[
            ["React 19 & TypeScript", "Une interface interactive avec un code typé."],
            ["TanStack Start & TanStack Router", "Le rendu des pages et la navigation entre les sections."],
            ["Vite & Tailwind CSS 4", "Les outils de développement et le design adaptatif bleu nuit, violet et vert."],
            ["Recharts & Lucide", "Les graphiques interactifs et les icônes du tableau de bord."],
            ["Vitest & Testing Library", "Les tests du projet, notamment le classement et les réponses de l’assistant."],
            ["Données locales de démonstration", "Les exemples sont intégrés au projet : aucune API de résultats en direct n’est utilisée."],
          ].map(([title, description]) => (
            <div key={title}><dt className="font-semibold">{title}</dt><dd className="mt-1 text-sm leading-relaxed text-muted-foreground">{description}</dd></div>
          ))}
        </dl>
      </section>
      <Link to="/" className="mt-8 inline-flex items-center gap-2 rounded-xl border border-border px-5 py-3 font-semibold transition-colors hover:bg-secondary">Retour à l’accueil <ArrowRight className="size-4" /></Link>
    </PageShell>
  );
}