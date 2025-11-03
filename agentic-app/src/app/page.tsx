import { SceneCard } from "@/components/SceneCard";

export default function Home() {
  const scenes = [
    {
      title: "The Trap is Sprung",
      subtitle:
        "Naruto’s casual promise collides with Hinata’s ironclad interpretation of “anything.”",
      mood: "Scene 01 · tension level: kunai sharp",
      highlight:
        "Naruto has officially entered the high-stakes arena known as “accidentally agreeing to undefined terms.”",
      quotes: [
        {
          speaker: "Naruto (internal screaming)",
          line: "Oh no. Oh no. That’s a binding contract in girl language.",
        },
        {
          speaker: "Hinata (smiling sweetly, radiating menace)",
          line: "So… you’ll do anything, right?",
        },
        {
          speaker: "Naruto",
          line: "Uh— I mean— anything anything? Or like— anything as in… homework-related anything?",
        },
        {
          speaker: "Hinata",
          line: "You didn’t specify.",
          aside: "Smiles like Neji just got replaced by a demon lawyer.",
        },
      ],
    },
    {
      title: "The “Favor”",
      subtitle:
        "The peanut gallery assembles as Hinata reveals her request with terrifying calm.",
      mood: "Scene 02 · collateral damage: social",
      highlight:
        "Witness reports indicate Naruto’s survival odds plummet by 73% once Kiba starts narrating events.",
      quotes: [
        {
          speaker: "Kiba (peeking around the corner)",
          line: "Yo, she’s finally cashing in that debt. Man’s doomed.",
        },
        {
          speaker: "Shino (adjusting sunglasses indoors)",
          line: "Observation: Naruto’s social naivety is about to cost him his dignity.",
        },
        {
          speaker: "Kiba",
          line: "You mean his freedom.",
        },
        {
          speaker: "Hinata (serene storm)",
          line: "Okay Naruto, here’s what I want.",
        },
        {
          speaker: "Naruto (already sweating)",
          line: "Oh boy.",
        },
        {
          speaker: "Hinata",
          line: "Pretend to be my boyfriend for a week.",
        },
        {
          speaker: "Naruto (voice cracks in seven places)",
          line: "Wha—WHAT?! WHY?!",
        },
        {
          speaker: "Hinata",
          line: "Ino won’t stop teasing me about not having a boyfriend.",
        },
        {
          speaker: "Naruto",
          line: "So I’m just— what— your decoy?",
        },
        {
          speaker: "Hinata (legal assassin)",
          line: "No. My promise-fulfillment partner.",
        },
        {
          speaker: "Naruto (accepting fate)",
          line: "...That sounds legally terrifying.",
        },
      ],
    },
    {
      title: "The Chaos Montage",
      subtitle:
        "Because the universe heard “fake dating” and immediately queued the sitcom soundboard.",
      mood: "Scene 03 · chaos vector: maximal",
      highlight:
        "Week-one deliverables: survive Auntie Tsunade’s interrogation, dodge Ino’s polygraph gossip brunch, and remember the cover story in front of Kakashi.",
      quotes: [
        {
          speaker: "Day 1 · Ichiraku",
          line: "Hinata rates their compatibility on a spreadsheet. Naruto rates the miso broth a perfect ten.",
        },
        {
          speaker: "Day 3 · Training Grounds",
          line: "Sakura spots them holding hands. Naruto suddenly forgets how to walk, breathe, and exist.",
        },
        {
          speaker: "Day 5 · Ino’s Trap House",
          line: "Ino: “If you’re really together, what’s Naruto’s ramen order on gloomy Tuesdays?”",
          aside: "Hinata answers instantly. Naruto is both impressed and alarmed.",
        },
        {
          speaker: "Finale · Team Debrief",
          line: "Kakashi quietly takes notes for a future romance novel. Shino ships them out loud.",
        },
      ],
    },
  ];

  const chaosMoments = [
    {
      label: "Mission Cover Story",
      detail:
        "Hinata drafts a seven-slide briefing. Naruto doodles foxes wearing tuxedos in the margins.",
    },
    {
      label: "Teammate Overwatch",
      detail:
        "Kiba live-tweets the whole week in the clan group chat. Akamaru provides reaction gifs.",
    },
    {
      label: "Unexpected Plot Twist",
      detail:
        "Naruto catches feelings somewhere between fake hand-holding and Hinata’s smile #37.",
    },
    {
      label: "Boss-Level Encounter",
      detail:
        "Hiashi invites Naruto for tea. Naruto survives by quoting the promise clause verbatim.",
    },
  ];

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <main className="mx-auto flex max-w-6xl flex-col gap-20 px-6 pb-32 pt-24 sm:px-10 lg:px-20">
        <header className="relative overflow-hidden rounded-3xl border border-white/15 bg-gradient-to-br from-purple-900 via-slate-900 to-slate-950 p-10 shadow-[0_20px_120px_-40px_rgba(56,189,248,0.65)]">
          <div className="absolute -left-24 top-10 h-64 w-64 rounded-full bg-purple-500/30 blur-3xl" />
          <div className="absolute -right-20 bottom-0 h-64 w-64 rounded-full bg-pink-500/20 blur-3xl" />
          <div className="relative space-y-6">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-1 text-xs font-semibold uppercase tracking-[0.35em] text-violet-100">
              arc dossier · mission ♡ cover
            </span>
            <h1 className="text-4xl font-black tracking-tighter sm:text-5xl lg:text-6xl">
              Hinata’s Binding Clause
            </h1>
            <p className="max-w-2xl text-lg text-slate-200/95">
              A cinematic recap of the week Naruto accidentally signed up to be
              Hinata’s “promise-fulfillment partner.” Expect contractual
              loopholes, jealous rival teams, and romance levels that violate
              standard shinobi safety protocol.
            </p>
            <div className="flex flex-wrap gap-3 text-sm font-medium text-slate-300">
              <span className="rounded-full border border-white/20 bg-white/5 px-4 py-2">
                Fake Dating Arc
              </span>
              <span className="rounded-full border border-white/20 bg-white/5 px-4 py-2">
                Comedy Mission Report
              </span>
              <span className="rounded-full border border-white/20 bg-white/5 px-4 py-2">
                Maximum Fluster
              </span>
            </div>
          </div>
        </header>

        <div className="grid gap-12 lg:gap-16">
          {scenes.map((scene, index) => (
            <SceneCard key={scene.title} index={index + 1} {...scene} />
          ))}
        </div>

        <section className="rounded-3xl border border-white/10 bg-white/5 p-10 shadow-[0_20px_80px_-28px_rgba(165,180,252,0.45)] backdrop-blur">
          <div className="space-y-4">
            <h2 className="text-3xl font-bold tracking-tight text-white">
              Fallout Forecast
            </h2>
            <p className="text-base text-slate-300">
              Classified field notes summarizing the week-long masquerade and
              its side effects on the Hidden Leaf rumor mill.
            </p>
          </div>
          <div className="mt-8 grid gap-6 md:grid-cols-2">
            {chaosMoments.map((moment) => (
              <div
                key={moment.label}
                className="group rounded-2xl border border-white/15 bg-slate-950/60 p-6 transition hover:-translate-y-1 hover:border-violet-300/40 hover:bg-slate-900/70"
              >
                <p className="text-sm font-semibold uppercase tracking-widest text-violet-200">
                  {moment.label}
                </p>
                <p className="mt-3 text-base text-slate-200">
                  {moment.detail}
                </p>
              </div>
            ))}
          </div>
        </section>

        <footer className="rounded-3xl border border-white/10 bg-white/5 p-8 text-sm text-slate-300">
          <p>
            Mission status: ongoing. Naruto has yet to realize that the
            “pretend” clause expired three days ago. Hinata is patiently waiting
            for him to renegotiate under far less hypothetical terms.
          </p>
        </footer>
      </main>
    </div>
  );
}
