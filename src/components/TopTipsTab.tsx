import { PHRASES } from "../data/phrases";

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="rounded-lg border border-ash-2 bg-ash p-5 sm:p-6">
      <h2 className="font-display uppercase tracking-wide text-xl sm:text-2xl text-bone mb-3">{title}</h2>
      <div className="space-y-3 text-sm sm:text-base text-bone/90 leading-relaxed">{children}</div>
    </section>
  );
}

export function TopTipsTab() {
  return (
    <div className="space-y-6">
      <Section title="Drink Tickets (ワンドリンク制)">
        <p>
          Most livehouses run a <span className="text-cyan font-semibold">1-drink system</span> — a mandatory
          drink charge, usually <span className="font-mono">¥500–700</span>, on top of your ticket price.
          Sometimes it's bundled into the door price, sometimes you pay it separately at entry.
        </p>
        <p>
          You'll get a drink chip or ticket in exchange — take it to the bar to swap for a soft drink or
          alcohol. It's not optional, so budget for it even if a show looks cheap.
        </p>
      </Section>

      <Section title="Cheki (チェキ)">
        <p>
          After the show, many bands sell <span className="text-pink font-semibold">cheki</span> — instant
          Polaroid-style photos with band members — usually{" "}
          <span className="font-mono">¥1,000–1,500</span>, bought directly at the merch table (物販).
        </p>
        <p>
          This is separate from filming during the set. Many bands — especially visual kei and idol
          metal acts — ban photo and video during the actual performance, marked with{" "}
          <span className="text-crimson font-semibold">撮影禁止</span> ("no filming") signs. Save your camera
          for the cheki line.
        </p>
      </Section>

      <Section title="Stick Around After the Show">
        <p>
          Merch tables (物販) and cheki lines properly open after the last band finishes. This is often the
          best — sometimes only — chance to meet the band, get something signed, and buy merch directly from
          them. Don't bolt for the exit the moment the lights come up.
        </p>
      </Section>

      <section className="rounded-lg border border-ash-2 bg-ash p-5 sm:p-6">
        <h2 className="font-display uppercase tracking-wide text-xl sm:text-2xl text-bone mb-1">
          Romaji Phrase Table
        </h2>
        <p className="text-xs text-smoke font-mono mb-4">For non-Japanese speakers — read left to right</p>

        <div className="overflow-x-auto scrollbar-thin">
          <table className="w-full min-w-[560px] border-collapse">
            <thead>
              <tr className="border-b border-ash-2 text-left">
                <th className="py-2 pr-4 font-mono text-xs uppercase tracking-wide text-smoke">Situation</th>
                <th className="py-2 pr-4 font-mono text-xs uppercase tracking-wide text-cyan">Romaji</th>
                <th className="py-2 font-mono text-xs uppercase tracking-wide text-smoke">English Meaning</th>
              </tr>
            </thead>
            <tbody>
              {PHRASES.map((phrase) => (
                <tr key={phrase.situation} className="border-b border-ash-2/60 last:border-0">
                  <td className="py-2.5 pr-4 text-sm text-bone/90">{phrase.situation}</td>
                  <td className="py-2.5 pr-4 font-mono text-sm text-cyan">{phrase.romaji}</td>
                  <td className="py-2.5 text-sm text-smoke">{phrase.meaning}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <Section title="Other Practical Tips">
        <ul className="list-disc list-inside space-y-2">
          <li>
            <span className="text-bone font-semibold">Door tickets are common</span> — you often don't need to
            book in advance. Most livehouse shows sell tickets at the door (当日券), usually for a few hundred
            yen more than the advance price. Look for the "Door Available" badge on this app's show listings —
            it means you can just show up and pay to get in.
          </li>
          <li>
            <span className="text-bone font-semibold">Cash-only culture</span> — many livehouses and merch
            tables don't take cards, and door tickets are almost always cash-only. Bring enough yen, especially
            for door tickets, drink charges, and cheki.
          </li>
          <li>
            <span className="text-bone font-semibold">Seiban (整理番号)</span> — a numbered queue system.
            You're often assigned a number on arrival that determines your entry order, not your ticket
            purchase time. Check with venue staff how it's being run that night.
          </li>
          <li>
            <span className="text-bone font-semibold">Coin lockers</span> — most livehouses have them, cash
            only, for bags and coats. Useful since most shows are all-standing.
          </li>
          <li>
            <span className="text-bone font-semibold">All-standing venues</span> — general admission (フロア)
            typically means no seats. Expect to stand for the whole show, including support acts.
          </li>
          <li>
            <span className="text-bone font-semibold">Crowd etiquette</span> — Japanese crowds are generally
            respectful and give space; extreme moshing/circle pits vary by genre and venue. Watch the room
            before throwing yourself in.
          </li>
          <li>
            <span className="text-bone font-semibold">"Buppan" (物販)</span> — literally "goods sale," this is
            the merch table. You'll hear/see this term everywhere at Japanese shows.
          </li>
        </ul>
      </Section>
    </div>
  );
}
