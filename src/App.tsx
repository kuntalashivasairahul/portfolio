import {
  certifications,
  competitive,
  education,
  experience,
  highlights,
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
  action,
  children,
}: {
  id: string;
  title: string;
  band?: boolean;
  action?: { label: string; href: string };
  children: React.ReactNode;
}) {
  return (
    <section id={id} className={band ? "bg-band" : "bg-ground"}>
      <div className="mx-auto max-w-6xl 2xl:max-w-7xl px-6 py-24 md:px-10 md:py-32">
        {/* A header row, not a bare heading: the rule gives every section a top edge,
            and the right slot is where a section's one utility link belongs instead of
            trailing loose underneath the content. */}
        <div className="mb-14 flex items-baseline justify-between gap-6 border-b border-line pb-5">
          <h2 className="font-display text-3xl tracking-[-0.01em] md:text-4xl">{title}</h2>
          {action && (
            <a
              href={action.href}
              {...external(action.href)}
              className="shrink-0 text-sm text-muted transition-colors hover:text-ink"
            >
              {action.label}
            </a>
          )}
        </div>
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
    /* A contained floating pill, not an edge-to-edge bar. The full-width rule was the
       most generic element on the page; both references hold their nav inside a shape.
       Radius rule for the whole page: interactive controls are pill, containers stay
       square. Cards, tags and media keep their hard corners. */
    <header className="sticky top-3 z-50 px-4 md:top-5">
      <div className="mx-auto flex max-w-3xl items-center justify-between gap-6 rounded-full border border-line bg-ground/80 px-5 py-2.5 backdrop-blur-xl">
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
            className="rounded-full border border-muted px-3.5 py-1 text-sm transition-colors hover:border-ink"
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
          {/* Role, location and the old bordered availability box collapsed into one
              pill. The dot marks real state, which is the only thing a status dot is
              for. Three separate grey elements above the headline were three chances
              to look away before reaching the claim. */}
          <p className="inline-flex items-center gap-2.5 rounded-full border border-line px-3.5 py-1.5 text-xs text-muted">
            <span aria-hidden className="relative flex h-1.5 w-1.5 shrink-0">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-ink opacity-60" />
              <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-ink" />
            </span>
            {profile.availabilityShort}
          </p>

          {/* Capped in ch, not px: stacked, the headline would otherwise run the full
              container while the summary below it stops at 54ch, leaving the block
              ragged. Ceiling dropped from 4rem so the sentence lands in three lines
              at desktop instead of five, which pushed the buttons past the fold. */}
          <h1 className="mt-7 max-w-[26ch] font-display text-[clamp(2.25rem,4.4vw,3.5rem)] leading-[1.08] tracking-[-0.015em]">
            {profile.headline}
          </h1>

          <p className="mt-7 max-w-[54ch] text-base leading-[1.75] text-muted">
            {profile.summary.map((part, i) =>
              part.strong ? (
                <strong key={i} className="font-medium text-ink">
                  {part.text}
                </strong>
              ) : (
                <span key={i}>{part.text}</span>
              ),
            )}
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-x-8 gap-y-4">
            <a
              href="#work"
              className="rounded-full bg-ink px-5 py-2.5 text-sm font-medium text-ground transition-opacity hover:opacity-85"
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

        </div>

        {/* Measured results under a hairline, the way the reference closes its hero.
            All four are stated again further down; up here they land before the first
            scroll. Spanning both columns because inside the text column every label
            wrapped to two lines and the row read as clutter instead of as a ledger.
            order-last keeps it after the portrait, which carries lg:order-last too. */}
        <dl className="order-last grid grid-cols-2 gap-x-8 gap-y-6 border-t border-line pt-7 sm:grid-cols-4 lg:col-span-2">
          {highlights.map((item) => (
            <div key={item.label}>
              <dt className="tnum font-mono text-lg tracking-tight text-ink">{item.value}</dt>
              <dd className="mt-1.5 text-xs leading-snug text-muted">{item.label}</dd>
            </div>
          ))}
        </dl>
      </div>

    </section>
  );
}

function Work() {
  return (
    <Section id="work" title="Selected work" band>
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
                <div className="flex shrink-0 items-baseline gap-3">
                  {project.status && (
                    <span className="rounded-full border border-line px-2.5 py-0.5 text-[11px] text-muted">
                      {project.status}
                    </span>
                  )}
                  <span className="tnum font-mono text-xs text-muted">{project.year}</span>
                </div>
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
      <div className="divide-y divide-line border-t border-line">
        {experience.map((job) => (
          <article key={job.role} className="py-10 first:pt-0">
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
      <dl className="grid gap-px overflow-hidden border border-line bg-line sm:grid-cols-2">
        {skills.map((group, i) => (
          <div
            key={group.group}
            className={`bg-band p-6 ${
              i === skills.length - 1 && skills.length % 2 !== 0 ? "sm:col-span-2" : ""
            }`}
          >
            <dt className="text-sm font-medium">{group.group}</dt>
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
    <Section
      id="competitive"
      title="Competitive programming"
      action={{ label: "View profiles", href: competitive.href }}
    >
      {/* Given display size rather than the hairline rows the project metrics use.
          Two figures in that component read as a stub of a longer table; at this size
          they read as the point of the section. */}
      <dl className="grid gap-10 sm:grid-cols-2 sm:gap-16">
        {competitive.rows.map((row) => (
          <div key={row.label}>
            <dt className="tnum font-display text-5xl tracking-[-0.01em] md:text-6xl">
              {row.value}
            </dt>
            <dd className="mt-3 max-w-[32ch] text-sm leading-relaxed text-muted">{row.label}</dd>
          </div>
        ))}
      </dl>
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
