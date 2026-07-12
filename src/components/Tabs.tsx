export type TabKey = "shows" | "tips";

const TABS: { key: TabKey; label: string }[] = [
  { key: "shows", label: "Shows" },
  { key: "tips", label: "Top Tips!" },
];

type TabsProps = {
  active: TabKey;
  onChange: (tab: TabKey) => void;
};

export function Tabs({ active, onChange }: TabsProps) {
  return (
    <div className="mx-auto max-w-6xl px-4 pt-6">
      <div className="flex gap-2 border-b border-ash-2">
        {TABS.map((tab) => {
          const isActive = tab.key === active;
          return (
            <button
              key={tab.key}
              onClick={() => onChange(tab.key)}
              className={`font-display uppercase tracking-wide text-lg sm:text-xl px-4 sm:px-6 py-3 -mb-px border-b-2 transition-colors cursor-pointer ${
                isActive
                  ? "border-pink text-bone"
                  : "border-transparent text-smoke hover:text-bone"
              }`}
            >
              {tab.label}
            </button>
          );
        })}
      </div>
    </div>
  );
}
