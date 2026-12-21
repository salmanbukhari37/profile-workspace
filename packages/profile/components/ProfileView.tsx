'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';

import {
  profile,
  services,
  featuredWork,
  experience,
  skills,
  projects,
  education,
  clients,
} from '../app/data';
import { servicePages } from '../app/service-pages';
import {
  ArrowRightIcon,
  BriefcaseIcon,
  CheckList,
  DownloadIcon,
  ExternalLinkIcon,
  GithubIcon,
  GradCapIcon,
  LinkedinIcon,
  MailIcon,
  MapPinIcon,
  SectionHeading,
  SkillChip,
  Tag,
  WhatsAppIcon,
  buttonIcon,
  buttonPrimary,
  buttonSecondary,
  cardElevated,
  cardInteractive,
  labelSm,
} from './ui';

const NAV = [
  { id: 'about', label: 'About' },
  { id: 'services', label: 'What I Do' },
  { id: 'hire', label: 'Hire Me' },
  { id: 'experience', label: 'Experience' },
  { id: 'work', label: 'Work' },
  { id: 'projects', label: 'Projects' },
  { id: 'skills', label: 'Skills' },
  { id: 'education', label: 'Education' },
] as const;

type SectionId = (typeof NAV)[number]['id'];

const HIRE_POINTS = [
  'Written project plans and clear weekly milestones',
  'Direct, transparent communication from kickoff to launch',
  'Clean, maintainable code you own outright',
] as const;

const enquiryMailto = `mailto:${profile.email}?subject=${encodeURIComponent(
  'Project enquiry'
)}`;

const sectionClass =
  'flex scroll-mt-8 animate-surface-enter flex-col gap-gutter-lg';

export function ProfileView() {
  const [activeSection, setActiveSection] = useState<SectionId>(NAV[0].id);

  useEffect(() => {
    const sectionIds = NAV.map(({ id }) => id);

    const updateActiveSection = () => {
      const scrollY = window.scrollY;
      // Last section whose top is above this line is "active". (IntersectionObserver with
      // high thresholds never fires for very tall sections such as Experience.)
      const triggerLine = scrollY + window.innerHeight * 0.22;

      let activeId: SectionId = NAV[0].id;
      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (!el) continue;
        if (triggerLine >= el.getBoundingClientRect().top + scrollY)
          activeId = id;
      }
      setActiveSection(activeId);
    };

    updateActiveSection();
    window.addEventListener('scroll', updateActiveSection, { passive: true });
    window.addEventListener('resize', updateActiveSection);
    return () => {
      window.removeEventListener('scroll', updateActiveSection);
      window.removeEventListener('resize', updateActiveSection);
    };
  }, []);

  return (
    // Sidebar + content sit together in one centered frame (300px rail + 768px column + gutters),
    // so on wide screens the rail doesn't drift to the far left edge.
    <div className="min-h-screen bg-subtle-grid">
      <div className="mx-auto flex min-h-screen max-w-[1180px] flex-col lg:flex-row">
        {/* ─── Profile rail (300px on desktop, compact header on mobile) ─── */}
        <aside className="sidebar-scroll flex w-full flex-col gap-gutter-md border-b border-outline-variant/60 bg-surface-container-lowest px-gutter-md py-gutter-lg sm:px-gutter-lg lg:sticky lg:top-0 lg:h-screen lg:w-[300px] lg:shrink-0 lg:overflow-y-auto lg:border-b-0 lg:border-l lg:border-r">
          <div className="flex items-center gap-gutter-md lg:flex-col lg:items-start lg:gap-gutter-sm">
            <Image
              src={profile.photoSrc}
              alt={`${profile.name} — professional headshot`}
              width={288}
              height={288}
              className="h-20 w-20 shrink-0 rounded-lg border border-outline-variant/40 object-cover object-top shadow-sm lg:h-36 lg:w-36"
              priority
            />
            <div className="flex min-w-0 flex-col gap-gutter-xs lg:pt-gutter-xs">
              <span className={labelSm}>Portfolio</span>
              <h1 className="font-headline text-headline-md text-on-surface">
                {profile.name}
              </h1>
              <p className="font-label text-label-md text-primary">
                {profile.title}
              </p>
              <p className="font-body text-body-md text-on-surface-variant">
                React · Next.js · Node.js · TypeScript
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-gutter-sm lg:flex-col lg:items-start">
            <a
              href="#hire"
              title={profile.availability}
              className="inline-flex items-center gap-gutter-sm rounded-full border border-outline-variant bg-surface-container-lowest px-3 py-1 font-mono text-label-sm text-on-surface-variant transition-colors duration-state-change ease-state-change hover:border-primary/40 hover:text-on-surface"
            >
              <span
                className="h-2 w-2 shrink-0 rounded-full bg-status-success"
                aria-hidden
              />
              <span role="status">{profile.availabilityShort}</span>
            </a>
            <p className="flex items-center gap-gutter-xs text-on-surface-variant">
              <MapPinIcon />
              <span className="font-body text-body-md">{profile.location}</span>
            </p>
          </div>

          <div
            className="flex items-center gap-gutter-sm"
            aria-label="Social links"
          >
            <a
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
              className={buttonIcon}
              aria-label="GitHub profile"
            >
              <GithubIcon />
            </a>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className={buttonIcon}
              aria-label="LinkedIn profile"
            >
              <LinkedinIcon />
            </a>
            <a
              href={`mailto:${profile.email}`}
              className={buttonIcon}
              aria-label="Send email"
            >
              <MailIcon />
            </a>
            <a
              href={profile.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className={buttonIcon}
              aria-label="Message on WhatsApp"
            >
              <WhatsAppIcon />
            </a>
          </div>

          <hr className="border-outline-variant/50" />

          {/* Horizontal strip on mobile, vertical list on desktop. */}
          <nav aria-label="Portfolio sections">
            <ul className="no-scrollbar -mx-gutter-md flex gap-1 overflow-x-auto px-gutter-md sm:-mx-gutter-lg sm:px-gutter-lg lg:mx-0 lg:flex-col lg:overflow-visible lg:px-0">
              {NAV.map((item) => {
                const active = activeSection === item.id;
                return (
                  <li key={item.id} className="shrink-0">
                    <a
                      href={`#${item.id}`}
                      aria-current={active ? 'true' : undefined}
                      onClick={() => setActiveSection(item.id)}
                      className={`block whitespace-nowrap rounded-md px-3 py-1.5 font-label text-label-md transition-colors duration-state-change ease-state-change focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary ${
                        active
                          ? 'bg-surface-container-low text-primary'
                          : 'text-on-surface-variant hover:bg-surface-container-low hover:text-on-surface'
                      }`}
                    >
                      {item.label}
                    </a>
                  </li>
                );
              })}
            </ul>
          </nav>
        </aside>

        {/* ─── Main column ─── */}
        <main className="flex flex-1 justify-center px-gutter-md py-gutter-xl sm:px-gutter-xl lg:px-section">
          <div className="flex w-full max-w-3xl flex-col gap-section">
            {/* About */}
            <section
              id="about"
              className="flex scroll-mt-8 animate-surface-enter flex-col gap-gutter-md"
            >
              <span className="font-mono text-label-sm uppercase text-primary">
                Hello, I&apos;m {profile.name}
              </span>
              <h2 className="text-balance font-display text-display-lg-mobile text-on-surface lg:text-display-lg">
                {profile.heroHeadline}
              </h2>
              <p className="max-w-prose text-pretty font-body text-body-lg text-on-surface-variant">
                {profile.heroIntro}
              </p>
              <div className="flex flex-wrap items-center gap-gutter-md pt-gutter-sm">
                <a href={enquiryMailto} className={buttonPrimary}>
                  Email about your project
                </a>
                <a href={profile.cvPdf} download className={buttonSecondary}>
                  <DownloadIcon />
                  Download CV
                </a>
              </div>

              {/* Proof strip: experience + enterprise clients. */}
              <div className="mt-gutter-md flex flex-col gap-gutter-md rounded-lg border border-outline-variant/60 bg-surface-container-lowest px-gutter-lg py-gutter-md shadow-sm sm:flex-row sm:items-center sm:gap-gutter-lg">
                <p className="flex shrink-0 items-center gap-gutter-sm sm:border-r sm:border-outline-variant/60 sm:pr-gutter-lg">
                  <span className="font-display text-headline-lg text-primary">
                    11+
                  </span>
                  <span className="font-body text-body-md leading-5 text-on-surface-variant">
                    years shipping
                    <br />
                    production software
                  </span>
                </p>
                <div className="flex flex-col gap-gutter-xs">
                  <span className={labelSm}>
                    Developer portals delivered for
                  </span>
                  <ul className="flex flex-wrap gap-x-gutter-lg gap-y-gutter-xs">
                    {clients.map((client) => (
                      <li
                        key={client}
                        className="font-headline text-headline-md text-on-surface"
                      >
                        {client}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </section>

            {/* What I Do */}
            <section id="services" className={sectionClass}>
              <SectionHeading number="01">What I Do</SectionHeading>
              <p className="max-w-prose font-body text-body-lg text-on-surface-variant">
                Software engineer and full-stack JavaScript developer in
                Islamabad, Pakistan, working with teams locally and remotely.
              </p>
              <div className="grid gap-gutter-md sm:grid-cols-2">
                {services.map((service) => (
                  <article
                    key={service.title}
                    className={`${cardElevated} flex flex-col gap-gutter-sm`}
                  >
                    <h3 className="font-title text-title-md text-on-surface">
                      {service.title}
                    </h3>
                    <p className="flex-1 font-body text-body-md text-on-surface-variant">
                      {service.description}
                    </p>
                    <div className="flex flex-wrap gap-1.5 pt-gutter-xs">
                      {service.tags.map((tag) => (
                        <Tag key={tag}>{tag}</Tag>
                      ))}
                    </div>
                  </article>
                ))}
              </div>
            </section>

            {/* Hire Me */}
            <section id="hire" className={sectionClass}>
              <SectionHeading number="02">
                Hire a Freelance Developer in Islamabad
              </SectionHeading>
              <article
                className={`${cardElevated} flex flex-col gap-gutter-lg sm:p-gutter-xl`}
              >
                <div className="flex flex-col gap-gutter-md">
                  <p className="max-w-prose text-pretty font-body text-body-lg text-on-surface-variant">
                    Looking for an experienced freelancer? I build React and
                    Next.js frontends, Node.js and NestJS backends, APIs, and
                    developer portals for startups, agencies, and businesses in
                    Islamabad, Rawalpindi, and worldwide.
                  </p>
                  <CheckList items={HIRE_POINTS} />
                </div>

                <div className="flex flex-wrap items-center gap-gutter-md">
                  <a href={enquiryMailto} className={buttonPrimary}>
                    Email about your project
                  </a>
                  <a
                    href={profile.whatsapp}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={buttonSecondary}
                  >
                    <WhatsAppIcon />
                    Message on WhatsApp
                  </a>
                </div>

                <hr className="border-outline-variant/50" />

                <div className="flex flex-col gap-gutter-sm">
                  <span className={labelSm}>Services</span>
                  {servicePages.map((p) => (
                    <Link
                      key={p.slug}
                      href={`/${p.slug}`}
                      className={cardInteractive}
                    >
                      <span className="font-label text-label-lg text-primary">
                        {p.h1}
                      </span>
                      <ArrowRightIcon className="h-[18px] w-[18px] shrink-0 text-primary transition-transform duration-state-change ease-state-change group-hover:translate-x-0.5" />
                    </Link>
                  ))}
                </div>
              </article>
            </section>

            {/* Experience */}
            <section id="experience" className={sectionClass}>
              <SectionHeading number="03">Experience</SectionHeading>
              <div className="flex flex-col gap-gutter-md">
                {experience.map((job) => (
                  <article
                    key={`${job.company}-${job.period}`}
                    className={`${cardElevated} flex flex-col gap-gutter-md sm:p-gutter-xl`}
                  >
                    <header className="flex flex-col justify-between gap-gutter-sm sm:flex-row sm:items-start">
                      <div className="flex flex-col gap-gutter-xs">
                        <h3 className="font-title text-title-lg text-on-surface">
                          {job.role}
                        </h3>
                        <p className="flex items-center gap-gutter-xs font-body text-body-md text-on-surface-variant">
                          <BriefcaseIcon />
                          <span>
                            <span className="font-semibold text-primary">
                              {job.company}
                            </span>
                            {[job.location, job.type]
                              .filter(Boolean)
                              .map((part) => ` · ${part}`)}
                          </span>
                        </p>
                      </div>
                      <span className="shrink-0 self-start rounded-sm border border-outline-variant px-gutter-sm py-gutter-xs font-mono text-label-sm tabular-nums text-on-surface-variant">
                        {job.period}
                      </span>
                    </header>
                    <ul className="flex list-disc flex-col gap-gutter-sm pl-5 font-body text-body-md text-on-surface-variant marker:text-primary/60">
                      {job.highlights.map((h) => (
                        <li key={h} className="text-pretty">
                          {h}
                        </li>
                      ))}
                    </ul>
                  </article>
                ))}
              </div>
            </section>

            {/* Work */}
            <section id="work" className={sectionClass}>
              <SectionHeading number="04">Work</SectionHeading>
              <p className="max-w-prose font-body text-body-lg text-on-surface-variant">
                Public-facing documentation, developer portals, and API
                references for global platforms.
              </p>
              <div className="grid gap-gutter-md sm:grid-cols-2">
                {featuredWork.map((item) => (
                  <article
                    key={item.title}
                    className={`${cardElevated} flex flex-col gap-gutter-sm`}
                  >
                    <div className="flex items-start justify-between gap-gutter-sm">
                      <div className="flex min-w-0 flex-col gap-gutter-xs">
                        <h3 className="font-title text-title-md text-on-surface">
                          {item.title}
                        </h3>
                        <span className={labelSm}>{item.org}</span>
                      </div>
                      <a
                        href={item.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={buttonIcon}
                        aria-label={`Open ${item.title} (new tab)`}
                      >
                        <ExternalLinkIcon />
                      </a>
                    </div>
                    <p className="flex-1 font-body text-body-md text-on-surface-variant">
                      {item.description}
                    </p>
                    <div className="flex flex-wrap gap-1.5 pt-gutter-xs">
                      {item.tags.map((tag) => (
                        <Tag key={tag}>{tag}</Tag>
                      ))}
                    </div>
                  </article>
                ))}
              </div>
            </section>

            {/* Projects */}
            <section id="projects" className={sectionClass}>
              <SectionHeading number="05">
                Projects &amp; Achievements
              </SectionHeading>
              <div className="grid gap-gutter-md sm:grid-cols-2">
                {projects.map((project) => (
                  <article
                    key={project.title}
                    className={`${cardElevated} flex flex-col gap-gutter-sm`}
                  >
                    <h3 className="font-title text-title-md text-on-surface">
                      {project.title}
                    </h3>
                    <p className="flex-1 font-body text-body-md text-on-surface-variant">
                      {project.description}
                    </p>
                    <div className="flex flex-wrap gap-1.5 pt-gutter-xs">
                      {project.tags.map((tag) => (
                        <Tag key={tag}>{tag}</Tag>
                      ))}
                    </div>
                  </article>
                ))}
              </div>
            </section>

            {/* Skills */}
            <section id="skills" className={sectionClass}>
              <SectionHeading number="06">Skills</SectionHeading>
              <div className="grid gap-gutter-md sm:grid-cols-2">
                {Object.entries(skills).map(([category, items]) => (
                  <div
                    key={category}
                    className={`${cardElevated} flex flex-col gap-gutter-md`}
                  >
                    <h3 className="border-b border-outline-variant/50 pb-gutter-sm font-mono text-label-sm uppercase text-primary">
                      {category}
                    </h3>
                    <div className="flex flex-wrap gap-gutter-sm">
                      {items.map((skill) => (
                        <SkillChip key={skill}>{skill}</SkillChip>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* Education */}
            <section id="education" className={sectionClass}>
              <SectionHeading number="07">Education</SectionHeading>
              <article className={`${cardElevated} flex gap-gutter-md`}>
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-md border border-outline-variant/60 bg-surface-container-low text-primary">
                  <GradCapIcon />
                </div>
                <div className="flex flex-col gap-gutter-xs">
                  <h3 className="font-title text-title-lg text-on-surface">
                    {education.degree}
                  </h3>
                  <p className="font-body text-body-md text-on-surface-variant">
                    {education.school}
                  </p>
                  <p className="font-mono text-label-sm text-on-surface-variant">
                    {education.location} · {education.period}
                  </p>
                </div>
              </article>
            </section>

            <footer className="flex flex-col items-center gap-gutter-md border-t border-outline-variant/60 pt-gutter-xl text-center">
              <nav
                aria-label="Services"
                className="flex flex-wrap justify-center gap-x-gutter-lg gap-y-gutter-sm"
              >
                {servicePages.map((p) => (
                  <Link
                    key={p.slug}
                    href={`/${p.slug}`}
                    className="font-label text-label-md text-on-surface-variant transition-colors duration-state-change ease-state-change hover:text-primary"
                  >
                    {p.navLabel}
                  </Link>
                ))}
              </nav>
              <p className="font-body text-body-md text-on-surface-variant">
                © {new Date().getFullYear()} {profile.name} — Software Engineer,
                Frontend &amp; Node.js Developer in Islamabad, Pakistan
              </p>
            </footer>
          </div>
        </main>
      </div>
    </div>
  );
}
