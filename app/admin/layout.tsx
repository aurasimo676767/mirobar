// Tema fisso del pannello admin, indipendente dal tema scelto per il sito
// pubblico del cliente (colori/sfondo/font di quest'ultimo vivono solo in
// app/page.tsx). Così /admin resta sempre leggibile qualunque combinazione
// il gestore del locale scelga per il proprio sito.
const ADMIN_THEME = {
  "--accent": "#22c55e",
  backgroundColor: "#0b0b0f",
  colorScheme: "dark",
} as React.CSSProperties;

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <div style={ADMIN_THEME} className="min-h-screen text-white">
      {children}
    </div>
  );
}
