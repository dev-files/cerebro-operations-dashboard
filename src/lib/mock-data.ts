// Données fictives uniquement — aucun appel réseau.
export type Severity = "critique" | "attention" | "info";
export type ToolId = "Veille" | "OpsCheck" | "RevueCode" | "InboxOps" | "DocCheck" | "CerebroOps" | "ScienceShorts";

export interface FeedEvent {
  id: string;
  tool: ToolId;
  severity: Severity;
  time: string;
  title: string;
  proof: string;
  action: string;
  details: string;
  openDecision?: string;
}

export const FEED: FeedEvent[] = [
  { id: "e1", tool: "OpsCheck", severity: "critique", time: "07:42", title: "api.exemple-client.ca en panne", proof: "HTTP 502 sur 3 contrôles consécutifs", action: "Vérifier le fournisseur d'hébergement", details: "Transition sain → en panne à 07:31. Latence avant incident : 210 ms. Aucune réparation automatique n'est tentée." },
  { id: "e2", tool: "Veille", severity: "attention", time: "07:15", title: "Nouvel appel SIMAP : refonte portail cantonal", proof: "Échéance de dépôt : 19 déc. 2026", action: "Décider si on répond", details: "Lot unique, procédure ouverte, CPV 72000000. Correspondance mots-clés : 4/5.", openDecision: "Seuil de pertinence SIMAP à définir" },
  { id: "e3", tool: "RevueCode", severity: "attention", time: "06:58", title: "Livraison Claude #42 en attente", proof: "12 fichiers, 2 tests échouent", action: "Relire avant fusion", details: "Spec « veille-dedup » : 5 critères sur 6 couverts. Risque : migration de schéma non réversible." },
  { id: "e4", tool: "InboxOps", severity: "critique", time: "06:30", title: "Facture Revenu Québec — échéance demain", proof: "Montant : 1 284,00 $", action: "Payer ou contester", details: "Courriel du 2 déc. Aucune action n'est envoyée depuis Cerebro Tools." },
  { id: "e5", tool: "OpsCheck", severity: "attention", time: "05:00", title: "Certificat TLS expire dans 9 jours", proof: "blog.akim.dev — émis par Let's Encrypt", action: "Confirmer le renouvellement", details: "Le renouvellement automatique semble désactivé. Vérification manuelle requise." },
  { id: "e6", tool: "Veille", severity: "info", time: "04:12", title: "3 nouvelles missions freelance", proof: "TypeScript · Montréal / distanciel", action: "Parcourir la liste", details: "Taux affichés : 85–110 $/h. Dédoublonnage appliqué." },
  { id: "e7", tool: "Veille", severity: "info", time: "Hier 22:10", title: "Recours collectif autorisé : frais bancaires", proof: "Cour supérieure du Québec, 500-06-000XXX", action: "Vérifier l'admissibilité", details: "Période visée : 2019–2024. Inscription non requise pour l'instant.", openDecision: "Faut-il notifier les recours sans action requise ?" },
  { id: "e8", tool: "DocCheck", severity: "attention", time: "Hier 18:45", title: "Passeport : renouvellement à prévoir", proof: "Expiration dans 5 mois", action: "Planifier le rendez-vous", details: "Requis pour certains déplacements (6 mois de validité)." },
  { id: "e9", tool: "CerebroOps", severity: "info", time: "Hier 16:00", title: "Tâche planifiée ScienceShorts en retard", proof: "Dernier passage il y a 26 h", action: "Aucune — observation", details: "Le runtime local était hors ligne." },
];

export const VEILLE = [
  { source: "DV Lottery", last: "Aujourd'hui 06:00", next: "Inscriptions oct. 2027", news: 0, errors: 0 },
  { source: "Missions freelance", last: "Aujourd'hui 04:12", next: "Toutes les 4 h", news: 3, errors: 0 },
  { source: "Recours collectifs Québec", last: "Hier 22:10", next: "Quotidien 22:00", news: 1, errors: 0 },
  { source: "SIMAP", last: "Aujourd'hui 07:15", next: "Dépôt 19 déc. 2026", news: 1, errors: 0 },
  { source: "Financement", last: "Il y a 3 jours", next: "Quotidien 08:00", news: 0, errors: 2 },
];

export type OpsState = "sain" | "dégradé" | "en panne";
export const OPS: { name: string; state: OpsState; latency: number | null; tls: number; last: string; transitions: string }[] = [
  { name: "api.exemple-client.ca", state: "en panne", latency: null, tls: 61, last: "07:42", transitions: "sain → en panne (07:31)" },
  { name: "akim.dev", state: "sain", latency: 142, tls: 74, last: "07:40", transitions: "—" },
  { name: "blog.akim.dev", state: "sain", latency: 188, tls: 9, last: "07:40", transitions: "—" },
  { name: "cerebro-webhook", state: "dégradé", latency: 1840, tls: 45, last: "07:41", transitions: "sain → dégradé (06:12)" },
  { name: "status.exemple.ch", state: "sain", latency: 96, tls: 120, last: "07:39", transitions: "en panne → sain (hier 23:02)" },
];

export const REVIEWS = [
  { id: "#42", title: "veille: dédoublonnage des missions", files: 12, tests: "38/40", risk: "élevé", spec: "5/6 critères", note: "Migration non réversible" },
  { id: "#41", title: "opscheck: alerte TLS < 14 jours", files: 4, tests: "12/12", risk: "faible", spec: "4/4 critères", note: "Prêt" },
  { id: "#40", title: "inboxops: extraction des montants", files: 7, tests: "21/22", risk: "moyen", spec: "3/4 critères", note: "Devise CHF non gérée" },
];

export const INBOX = [
  { from: "Revenu Québec", subject: "Avis de cotisation", urgency: "critique" as Severity, due: "6 déc.", amount: "1 284,00 $", action: "Payer ou contester" },
  { from: "Client Studio Nord", subject: "Facture #2026-118 en retard", urgency: "attention" as Severity, due: "10 déc.", amount: "4 500,00 $", action: "Relancer manuellement" },
  { from: "Hydro-Québec", subject: "Relevé disponible", urgency: "info" as Severity, due: "22 déc.", amount: "96,40 $", action: "Aucune" },
  { from: "SIMAP", subject: "Questions-réponses publiées", urgency: "attention" as Severity, due: "12 déc.", amount: "—", action: "Lire les réponses" },
  { from: "Banque", subject: "Nouvelle offre de carte", urgency: "info" as Severity, due: "—", amount: "—", action: "Ignorer" },
];

export type ToolState = "sain" | "en retard" | "erreur" | "prévu";
export const TOOLS: { id: ToolId; desc: string; state: ToolState; runtime: "hébergé" | "local"; last: string; gain: string; open?: string }[] = [
  { id: "Veille", desc: "Surveille sources et échéances", state: "erreur", runtime: "hébergé", last: "07:15", gain: "≈ 3 h/sem." },
  { id: "OpsCheck", desc: "Disponibilité, latence, TLS", state: "sain", runtime: "hébergé", last: "07:42", gain: "≈ 1 h/sem." },
  { id: "RevueCode", desc: "Prépare la relecture des livraisons", state: "sain", runtime: "local", last: "06:58", gain: "≈ 2 h/sem." },
  { id: "InboxOps", desc: "Trie les courriels sans agir", state: "sain", runtime: "hébergé", last: "06:30", gain: "≈ 2,5 h/sem.", open: "Accès lecture seule à la boîte : IMAP ou API ?" },
  { id: "DocCheck", desc: "Expirations de documents", state: "sain", runtime: "local", last: "Hier 18:45", gain: "≈ 0,5 h/mois" },
  { id: "CerebroOps", desc: "Santé des tâches planifiées", state: "sain", runtime: "hébergé", last: "Hier 16:00", gain: "Indirect" },
  { id: "ScienceShorts", desc: "Résumés scientifiques courts", state: "en retard", runtime: "local", last: "Il y a 26 h", gain: "À estimer", open: "Garder dans le monorepo ?" },
];

export const TOOL_IDS: ToolId[] = TOOLS.map((t) => t.id);
