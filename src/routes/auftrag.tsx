import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/auftrag')({
  head: () => ({
    meta: [
      { title: 'Fahrzeugauftrag Pro · Auftrag erfassen' },
      { name: 'description', content: 'Auftrag, Fahrzeugzustand, Fotos, Schäden und Unterschriften mobil dokumentieren.' },
    ],
  }),
  component: AuftragPage,
})

function AuftragPage() {
  return (
    <main className="h-dvh min-h-[600px] w-full overflow-hidden bg-[#f5f2ec]">
      <iframe
        className="h-full w-full border-0"
        src="/auftrag/index.html"
        title="Fahrzeugauftrag mobil erfassen"
      />
    </main>
  )
}
