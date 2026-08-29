import {
  certifications,
  competitive,
  education,
  experience,
  links,
  nav,
  profile,
  projects,
  skills,
} from "./content";
import PortraitField from "./PortraitField";

/* Off-site links open in a new tab; #anchors and mailto: stay in place. */
const external = (href: string) =>
  href.startsWith("http") ? { target: "_blank", rel: "noreferrer" } : {};

function Section({
  id,
  title,
  band,
  children,
}: {
  id: string;
  title: string;
  band?: boolean;
  children: React.ReactNode;
}) {
  return (
    <section id={id} className={band ? "bg-band" : "bg-ground"}>
      <div className="mx-auto max-w-6xl 2xl:max-w-7xl px-6 py-24 md:px-10 md:py-32">
        <h2 className="mb-14 font-display text-3xl tracking-[-0.01em] md:text-4xl">{title}</h2>
        {children}
      </div>
    </section>
  );
}

/* Values are measurements, so they get the mono face and tabular figures. */
function Results({ rows }: { rows: { value: string; label: string }[] }) {
  if (rows.length === 0) return null;
  return (
    <dl className="max-w-2xl">
      {rows.map((row) => (
        <div
          key={row.label}
          className="flex gap-6 border-t border-line py-3 last:border-b sm:gap-10"
        >
          <dt className="tnum w-24 shrink-0 font-mono text-sm sm:w-32">{row.value}</dt>
          <dd className="text-sm leading-relaxed text-muted">{row.label}</dd>
        </div>
      ))}
    </dl>
  );
}

function Media({ src, caption }: { src: string; caption: string }) {
  if (src) {
    return (
      <img
        src={src}
        alt={caption}
        className="aspect-[16/10] w-full border border-line object-cover"
      />
    );
  }
  return (
    <div className="flex aspect-[16/10] w-full items-center justify-center border border-line bg-ground px-6">
      <p className="text-center font-mono text-[11px] tracking-wide text-muted">{caption}</p>
    </div>
  );
}

function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-line bg-ground/85 backdrop-blur">
      <div className="mx-auto flex max-w-6xl 2xl:max-w-7xl items-center justify-between px-6 py-4 md:px-10">
        <a href="#top" className="text-sm font-medium tracking-tight">
          {profile.name}
        </a>
        <nav className="flex items-center gap-5 md:gap-7">
          {nav.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="hidden text-sm text-muted transition-colors hover:text-ink sm:block"
            >
              {item.label}
            </a>
          ))}
          <a
            href={profile.resumeUrl}
            /* A control's edge is its only affordance, so it clears 3:1 where the
               decorative hairlines do not. */
            className="border border-muted px-3 py-1.5 text-sm transition-colors hover:border-ink"
          >
            Resume
          </a>
        </nav>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section id="top" className="relative overflow-hidden">
      <div className="mx-auto grid max-w-6xl 2xl:max-w-7xl gap-x-12 gap-y-14 px-6 pb-28 pt-16 lg:grid-cols-[0.95fr_1.05fr] lg:items-center lg:px-10 lg:pb-36 lg:pt-28">
        {/* Two columns only once there is room for two. Between the phone and 1024px
            the text column was shrinking while the headline kept its desktop size, so
            the sentence broke into two-word lines beside a half-empty portrait. Below
            lg it stacks and the copy gets the full measure; the headline is fluid so it
            tracks the column instead of stepping to 4rem the moment md hits. */}
        <PortraitField
          src={profile.portrait}
          alt={`Portrait of ${profile.name}`}
          className="pointer-events-none order-first mx-auto aspect-[1024/820] w-full max-w-[clamp(20rem,80vw,30rem)] lg:order-last lg:max-w-none"
        />

        <div>
          {/* Who and where, before the claim — the rule between them is the same
              hairline the sections downpage use. Tracking tightens on a phone so the
              pair stays on one line instead of stranding the rule at a line end. */}
          <p className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-[11px] uppercase tracking-[0.14em] text-muted sm:text-xs sm:tracking-[0.18em]">
            <span>{profile.role}</span>
            <span aria-hidden className="h-px w-8 bg-line" />
            <span>{profile.location}</span>
          </p>

          {/* Capped in ch, not px: stacked, the headline would otherwise run the full
              container while the summary below it stops at 52ch, leaving the block
              ragged. The cap is wider than the lg column, so desktop is untouched. */}
          <h1 className="mt-8 max-w-[22ch] font-display text-[clamp(2.25rem,5vw,4rem)] leading-[1.06] tracking-[-0.015em]">
            {profile.headline}
          </h1>

          <p className="mt-8 max-w-[52ch] text-base leading-[1.75] text-muted">{profile.summary}</p>

          {/* The one line a recruiter scans for, so it gets a live dot and a box
              rather than sitting as a third grey paragraph. */}
          <p className="mt-7 inline-flex max-w-[52ch] items-start gap-2.5 border border-line px-3.5 py-2 text-xs leading-relaxed text-muted">
            <span aria-hidden className="relative mt-1.5 flex h-1.5 w-1.5 shrink-0">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-ink opacity-60" />
              <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-ink" />
            </span>
            {profile.availability}
          </p>

          <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-4">
            <a
              href="#work"
              className="bg-ink px-5 py-2.5 text-sm font-medium text-ground transition-opacity hover:opacity-85"
            >
              View work
            </a>
            <a
              href={profile.resumeUrl}
              className="text-sm text-muted hover:text-ink hover:underline"
            >
              See full resume
            </a>
          </div>

          <ul className="mt-14 flex flex-wrap gap-x-7 gap-y-3">
            {links.map((link) => (
              <li key={link.label}>
                <a
                  href={link.href}
                  {...external(link.href)}
                  className="text-sm text-muted transition-colors hover:text-ink hover:underline"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Decorative only — a horizon glow closing out the hero, like the reference. */}
      <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-10 flex justify-center md:bottom-16">
        <div className="h-px w-2/3 max-w-xl bg-gradient-to-r from-transparent via-ink to-transparent" />
        <div className="absolute h-10 w-2/3 max-w-xl rounded-full bg-ink/40 blur-3xl" />
      </div>
    </section>
  );
}

function Work() {
  return (
    <Section id="work" title="Selected work" band>
      {/* Index row for a fast scan, jumping to the matching deep dive below —
          same numbering convention as Experience and Skills. */}
      <div className="mb-20 grid gap-px overflow-hidden border border-line bg-line sm:grid-cols-2">
        {projects.map((project, i) => (
          <a
            key={project.id}
            href={`#${project.id}`}
            className="group flex flex-col bg-band p-6 transition-colors hover:bg-ground"
          >
            <div className="flex items-baseline justify-between">
              <span className="tnum font-mono text-xs text-muted">{String(i + 1).padStart(2, "0")}</span>
              <span className="tnum font-mono text-xs text-muted">{project.year}</span>
            </div>
            <h3 className="mt-8 font-display text-xl tracking-[-0.01em] group-hover:underline">
              {project.name}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-muted">{project.blurb}</p>
          </a>
        ))}
      </div>

      {/* One project per row. Two projects of unequal depth in a two-up grid leaves
          the shallower one trailing half a column of empty space. */}
      <div className="space-y-20 md:space-y-28">
        {projects.map((project) => (
          <article
            key={project.id}
            id={project.id}
            className="grid scroll-mt-24 items-start gap-8 md:grid-cols-[1.1fr_1fr] md:gap-14"
          >
            <Media src={project.image} caption={project.mediaCaption} />

            <div>
              <div className="flex items-baseline justify-between gap-4">
                <h3 className="font-display text-2xl tracking-[-0.01em]">{project.name}</h3>
                <span className="tnum font-mono text-xs text-muted">{project.year}</span>
              </div>
              <p className="mt-3 text-base leading-relaxed text-muted">{project.blurb}</p>

              {project.metrics.length > 0 && (
                <div className="mt-7">
                  <Results rows={project.metrics} />
                </div>
              )}

              <ul className="mt-7 space-y-2.5">
                {project.notes.map((note) => (
                  <li key={note} className="text-sm leading-relaxed text-muted">
                    {note}
                  </li>
                ))}
              </ul>

              <ul className="mt-7 flex flex-wrap gap-2">
                {project.stack.map((tech) => (
                  <li
                    key={tech}
                    className="border border-line px-2.5 py-1 text-[11px] uppercase tracking-[0.08em] text-muted"
                  >
                    {tech}
                  </li>
                ))}
              </ul>

              {(project.demoUrl || project.repoUrl) && (
                <div className="mt-7 flex gap-6">
                  {project.demoUrl && (
                    <a
                      href={project.demoUrl}
                      {...external(project.demoUrl)}
                      className="text-sm hover:underline"
                    >
                      Live demo
                    </a>
                  )}
                  {project.repoUrl && (
                    <a
                      href={project.repoUrl}
                      {...external(project.repoUrl)}
                      className="text-sm hover:underline"
                    >
                      Source
                    </a>
                  )}
                </div>
              )}
            </div>
          </article>
        ))}
      </div>
    </Section>
  );
}

function Experience() {
  return (
    <Section id="experience" title="Experience">
      {/* Indexed like a log, not a resume paragraph — the number is a position marker,
          not a rank, so it stays a muted mono digit rather than competing with the role. */}
      <div className="divide-y divide-line border-t border-line">
        {experience.map((job, i) => (
          <article key={job.role} className="grid gap-x-8 gap-y-3 py-10 first:pt-0 sm:grid-cols-[3rem_1fr]">
            <span className="tnum font-mono text-sm text-muted">{String(i + 1).padStart(2, "0")}</span>
            <div>
              <div className="flex flex-wrap items-baseline justify-between gap-x-8 gap-y-1">
                <h3 className="font-display text-2xl tracking-[-0.01em]">{job.role}</h3>
                <span className="tnum font-mono text-xs text-muted">{job.period}</span>
              </div>
              <p className="mt-2 text-sm text-muted">
                {job.org} · {job.location}
              </p>
              <ul className="mt-6 space-y-3">
                {job.points.map((point) => (
                  <li key={point} className="max-w-[70ch] text-sm leading-relaxed text-muted">
                    {point}
                  </li>
                ))}
              </ul>
            </div>
          </article>
        ))}
      </div>
    </Section>
  );
}

function Skills() {
  return (
    <Section id="skills" title="Skills" band>
      {/* One card per category, numbered like the process steps — a category is a
          phase of the same kind of work, so it earns the same index treatment. */}
      <dl className="grid gap-px overflow-hidden border border-line bg-line sm:grid-cols-2">
        {skills.map((group, i) => (
          <div
            key={group.group}
            className={`bg-band p-6 ${
              i === skills.length - 1 && skills.length % 2 !== 0 ? "sm:col-span-2" : ""
            }`}
          >
            <div className="flex items-baseline justify-between">
              <dt className="text-sm font-medium">{group.group}</dt>
              <span className="tnum font-mono text-xs text-muted">{String(i + 1).padStart(2, "0")}</span>
            </div>
            <dd className="mt-4 flex flex-wrap gap-x-3 gap-y-2 border-t border-line pt-4">
              {group.items.map((item) => (
                <span key={item} className="text-sm text-muted">
                  {item}
                </span>
              ))}
            </dd>
          </div>
        ))}
      </dl>
    </Section>
  );
}

function Competitive() {
  return (
    <Section id="competitive" title="Competitive programming">
      <Results rows={competitive.rows} />
      <a
        href={competitive.href}
        {...external(competitive.href)}
        className="mt-8 inline-block text-sm text-muted hover:text-ink hover:underline"
      >
        View profiles
      </a>
    </Section>
  );
}

function Background() {
  return (
    <Section id="background" title="Education and certifications" band>
      <div className="grid gap-14 md:grid-cols-2">
        <div className="space-y-7">
          {education.map((entry) => (
            <div key={entry.school}>
              <div className="flex items-baseline justify-between gap-4">
                <h3 className="text-sm font-medium">{entry.school}</h3>
                <span className="tnum font-mono text-xs text-muted">{entry.period}</span>
              </div>
              <p className="mt-1.5 text-sm leading-relaxed text-muted">{entry.detail}</p>
            </div>
          ))}
        </div>
        <div className="space-y-5">
          {certifications.map((cert) => (
            <div key={cert.name} className="flex items-baseline justify-between gap-6">
              <div>
                <p className="text-sm">{cert.name}</p>
                <p className="mt-0.5 text-sm text-muted">{cert.issuer}</p>
              </div>
              <span className="tnum shrink-0 font-mono text-xs text-muted">{cert.date}</span>
            </div>
          ))}
        </div>
      </div>
    </Section>
  );
}

function Contact() {
  return (
    <Section id="contact" title="Work with me">
      <div className="grid gap-10 md:grid-cols-[1fr_260px] md:items-start md:gap-16">
        {/* min-w-0 because a grid item's default min-width is auto: the email is one
            unbreakable token, so the 1fr column was refusing to shrink below its
            min-content width and shoving the portrait off-screen between 768 and 900px. */}
        <div className="min-w-0">
          {/* Same structured-data habit as the rest of the page, closing the way it opened. */}
          <dl className="mb-10 flex flex-wrap gap-x-10 gap-y-3 border-t border-line pt-6 font-mono text-xs text-muted">
            <div className="flex gap-2">
              <dt>Role</dt>
              <dd className="text-ink">{profile.role}</dd>
            </div>
            <div className="flex gap-2">
              <dt>Location</dt>
              <dd className="text-ink">{profile.location}</dd>
            </div>
          </dl>
          <p className="max-w-[52ch] text-base leading-[1.75] text-muted">
            {profile.availability} I&rsquo;m after AI/ML or software engineering roles, and email
            reaches me fastest.
          </p>
          <a
            href={`mailto:${profile.email}`}
            className="mt-12 inline-block break-all font-display text-[clamp(1.5rem,4vw,3rem)] tracking-[-0.01em] hover:underline"
          >
            {profile.email}
          </a>
        </div>
        {/* The page opens on the abstraction and closes on the person. Framed like the
            project stills rather than faded out — the studio backdrop is a grey vignette
            lighter than the page, so an unbounded photograph ends on a visible edge. */}
        <img
          src={profile.portrait}
          alt={profile.name}
          width={260}
          height={208}
          loading="lazy"
          className="w-full max-w-[260px] border border-line"
        />
      </div>
    </Section>
  );
}

export default function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Work />
        <Experience />
        <Skills />
        <Competitive />
        <Background />
        <Contact />
      </main>
      <footer className="border-t border-line">
        <div className="mx-auto flex max-w-6xl 2xl:max-w-7xl flex-wrap items-center justify-between gap-4 px-6 py-10 md:px-10">
          <p className="tnum font-mono text-xs text-muted">© 2026 {profile.name}</p>
          <ul className="flex flex-wrap gap-x-6 gap-y-2">
            {links.map((link) => (
              <li key={link.label}>
                <a
                  href={link.href}
                  {...external(link.href)}
                  className="whitespace-nowrap text-sm text-muted transition-colors hover:text-ink"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </footer>
    </>
  );
}
