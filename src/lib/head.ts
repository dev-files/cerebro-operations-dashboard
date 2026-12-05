export const pageHead = (t: string, d: string) => () => ({
  meta: [
    { title: `${t} — Cerebro Tools` },
    { name: "description", content: d },
    { property: "og:title", content: `${t} — Cerebro Tools` },
    { property: "og:description", content: d },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary" },
  ],
});
