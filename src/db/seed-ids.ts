/** Fixed IDs from supabase/seed.sql, for tests. */
const id = (n: number) =>
  `00000000-0000-4000-8000-${String(n).padStart(12, "0")}`;

export const SEED = {
  people: { noor: id(1), omar: id(2), sam: id(3), priya: id(4) },
  projects: { riverside: id(101), canalArts: id(102) },
  phases: { riversideDesign: id(202) },
  rows: {
    riversideUxLead: id(302),
    riversideDeveloperOmar: id(303),
    canalArtsPm: id(305),
  },
  internalBookings: { omarHosting: id(401) },
} as const;
