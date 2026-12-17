import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/')({
  head: () => ({
    meta: [
      { title: 'Fahrzeugauftrag Pro · Auftrag mobil erfassen' },
      { name: 'description', content: 'Aufträge, Fahrzeugzustand, Fotos und Unterschriften direkt am Smartphone dokumentieren.' },
    ],
  }),
  component: Home,
})

function Home() {
  return (
    <main className="min-h-dvh bg-[#f5f2ec] px-5 py-10 text-[#252b31] sm:px-8 sm:py-16">
      <div className="mx-auto max-w-5xl">
        <header className="flex items-center justify-between border-b border-[#d8d4cc] pb-5">
          <a href="/auftrag/" className="flex items-center gap-3 font-semibold tracking-tight">
            <span className="grid h-10 w-10 place-items-center rounded-xl bg-[#f07832] text-[#20262c]">FA</span>
            <span>Fahrzeugauftrag <span className="font-normal text-[#73777b]">Pro</span></span>
          </a>
          <span className="rounded-full border border-[#d8d4cc] px-3 py-1.5 text-xs text-[#646a6f]">Offline-fähig · lokal gespeichert</span>
        </header>
        <section className="grid items-center gap-12 py-14 md:grid-cols-[1.1fr_.9fr] md:py-24">
          <div>
            <p className="mb-5 text-xs font-bold uppercase tracking-[.2em] text-[#d45d20]">Mobile Auftragserfassung</p>
            <h1 className="max-w-xl text-4xl font-semibold leading-[1.08] tracking-tight sm:text-6xl">Alles zum Auftrag. Direkt am Fahrzeug.</h1>
            <p className="mt-6 max-w-lg text-lg leading-8 text-[#646a6f]">Erfasse Kundendaten, Fahrzeugzustand und Schäden vor Ort. Ergänze Fotos und Unterschriften – und teile den fertigen Auftrag, ohne eine App installieren zu müssen.</p>
            <a href="/auftrag/" className="mt-9 inline-flex min-h-14 items-center gap-3 rounded-xl bg-[#f07832] px-6 font-semibold text-[#20262c] shadow-sm transition hover:-translate-y-0.5 hover:bg-[#e66c27]">Auftrag starten <span aria-hidden="true">→</span></a>
            <p className="mt-4 text-sm text-[#73777b]">Die eigenständige Datei liegt unter <code className="rounded bg-[#e8e4dc] px-1.5 py-1">/auftrag/index.html</code>.</p>
          </div>
          <div className="rounded-[2rem] bg-[#252b31] p-5 text-[#f5f2ec] shadow-xl sm:p-8">
            <div className="flex items-center justify-between border-b border-white/10 pb-5"><div><p className="text-xs uppercase tracking-[.18em] text-white/50">Neuer Auftrag</p><p className="mt-1 text-xl font-semibold">Fahrzeugannahme</p></div><span className="rounded-full bg-[#f07832]/15 px-3 py-1 text-xs font-medium text-[#ffad78]">Entwurf</span></div>
            <div className="grid grid-cols-2 gap-3 py-6">{[['01','Auftrag'],['02','Fahrzeug'],['03','Zustand'],['04','Abnahme']].map(([n,label]) => <div key={n} className="rounded-xl border border-white/10 bg-white/[.04] p-4"><span className="text-xs text-[#f07832]">{n}</span><p className="mt-2 font-medium">{label}</p></div>)}</div>
            <div className="rounded-xl bg-white/[.06] p-4"><div className="flex items-center justify-between"><span className="text-sm text-white/70">Auftrag vollständig</span><span className="text-sm font-medium">3 / 8</span></div><div className="mt-3 h-1.5 overflow-hidden rounded-full bg-white/10"><div className="h-full w-[38%] rounded-full bg-[#f07832]" /></div></div>
            <p className="mt-5 text-xs text-white/45">Fotos · Schäden · Fahrer- und Kundenunterschrift</p>
          </div>
        </section>
        <footer className="border-t border-[#d8d4cc] pt-5 text-xs text-[#73777b]">Fahrzeugauftrag Pro <span className="mx-2">·</span> Daten bleiben auf diesem Gerät</footer>
      </div>
    </main>
  )
}
