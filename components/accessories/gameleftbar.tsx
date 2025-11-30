// New component (put at the bottom of app/(withntGamesHeader)/games/wordle/page.tsx)
export default function Sidebar({
    open,
    onClose,
  }: {
    open: boolean;
    onClose: () => void;
  }) {
    const sections = [
      {
        title: "Games",
        items: [
          { label: "Wordle", links: ["How to Play", "Editor’s Tips", "Hard Mode"] },
          { label: "The Mini", links: ["Today’s Mini", "Archive", "Tips"] },
          { label: "Crossword", links: ["Today’s", "Archive", "Spelling Bee"] },
        ],
      },
    ];
  
    return (
      <>
        {/* Overlay */}
        <div
          className={`fixed inset-0 z-50 bg-black/40 transition-opacity ${
            open ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
          }`}
          onClick={onClose}
        />
        {/* Drawer */}
        <aside
          className={`fixed inset-y-0 left-0 z-50 w-[320px] max-w-[85vw] bg-white shadow-xl transition-transform duration-300
          ${open ? "translate-x-0" : "-translate-x-full"}`}
          role="dialog"
          aria-modal="true"
        >
          {/* Header */}
          <div className="flex items-center h-14 px-3 gap-2 border-b border-neutral-300">
            <button
                onClick={onClose}
                aria-label="Close"
                className="mr-2 h-9 w-9 rounded font-bold hover:bg-neutral-100 grid place-items-center text-neutral-700"
            > X </button>
            <button className="h-10 w-10 flex flex-row items-center justify-center">
                <img src="/Images/nytLogo.png" alt="NYT" className="h-6 w-auto" />
                <div className="border-l border-neutral-300 h-6 w-px mr-2"/>
                <div className="font-bold">Games</div>
            </button>
            
          </div>
  
          {/* Top gray section */}
          <div className="bg-neutral-100 px-4 py-4">
            <div className="text-sm font-semibold">Enjoy more from New York Times Games</div>
            <p className="text-xs text-neutral-700 mt-1">
              Subscribe for unlimited puzzles, statistics and more.
            </p>
            <button className="mt-3 h-9 rounded-sm bg-black px-4 text-xs font-semibold text-white hover:bg-neutral-800">
              Subscribe
            </button>
          </div>
  
          {/* Content */}
          <div className="px-3 py-3 overflow-y-auto h-[calc(100vh-14rem)]">
            {/* News */}
            <div className="mb-4">
              <div className="text-xs font-bold tracking-wide text-neutral-700">NEWS</div>
              <a
                href="/"
                className="mt-2 block text-sm hover:underline text-neutral-900"
                onClick={onClose}
              >
                Back to Main Page
              </a>
            </div>
  
            {/* Games (accordion) */}
            {sections.map((sec, idx) => (
              <div key={idx} className="mb-3">
                <div className="text-xs font-bold tracking-wide text-neutral-700">{sec.title.toUpperCase()}</div>
                <div className="mt-2 space-y-1">
                  {sec.items.map((g, i) => (
                    <Details key={i} summary={g.label}>
                      <ul className="pl-3 py-1 space-y-1">
                        {g.links.map((t, k) => (
                          <li key={k}>
                            <button
                              className="text-sm text-left text-neutral-800 hover:underline"
                              onClick={onClose}
                            >
                              {t}
                            </button>
                          </li>
                        ))}
                      </ul>
                    </Details>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </aside>
      </>
    );
  }
  
  function Details({ summary, children }: { summary: string; children: React.ReactNode }) {
    return (
      <details className="group rounded">
        <summary className="flex cursor-pointer select-none items-center justify-between rounded px-2 py-2 hover:bg-neutral-100">
          <span className="text-sm font-medium">{summary}</span>
          <span className="text-neutral-500 transition-transform group-open:rotate-90">›</span>
        </summary>
        <div className="px-2">{children}</div>
      </details>
    );
  }