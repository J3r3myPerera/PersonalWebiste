import { contributions } from "@/lib/content";

export default function OpenSource() {
  return (
    <section id="opensource" aria-labelledby="opensource-title" className="wrap pt-16 md:pt-24">
      <div className="sheet px-5 py-7 sm:px-7 sm:py-8">
        <h2 id="opensource-title" className="text-head font-bold tracking-[-0.01em]">
          Open source
        </h2>
        <div className="mt-6 space-y-9">
          {contributions.map((c) => (
            <article key={c.repo} className="grid gap-x-10 gap-y-2 lg:grid-cols-[4fr_7fr]">
              <div>
                <h3 className="break-words font-sans font-semibold">{c.repo}</h3>
                <p className="mt-0.5 max-w-[40ch] text-small text-muted">{c.about}</p>
              </div>
              <ul>
                {c.pulls.map((pull) => (
                  <li key={pull.number}>
                    <a
                      href={`https://github.com/${c.repo}/pull/${pull.number}`}
                      target="_blank"
                      rel="noreferrer"
                      className="group flex flex-wrap items-baseline justify-between gap-x-6 py-1.5"
                    >
                      <span className="link group-hover:decoration-current">{pull.title}</span>
                      <span className="text-small tabular-nums text-muted">
                        {pull.state}
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
