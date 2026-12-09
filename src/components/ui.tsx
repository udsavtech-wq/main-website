import Image from "next/image";
import Link from "next/link";
import type { Photo } from "@/content/photos";

export function Arrow() {
  return (
    <svg viewBox="0 0 16 16" className="h-4 w-4 shrink-0" fill="none" aria-hidden="true">
      <path d="M1.5 8h12M9 3.5 13.5 8 9 12.5" stroke="currentColor" strokeWidth="1.6" />
    </svg>
  );
}

type Action = { label: string; href: string };

export function Actions({ items, onDark = false }: { items: Action[]; onDark?: boolean }) {
  return (
    <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
      {items.map((item, index) => {
        const style = index === 0 ? (onDark ? "btn-light" : "btn-primary") : onDark ? "btn-outline-light" : "btn-secondary";
        return (
          <Link key={item.label} href={item.href} className={`btn ${style}`}>
            {item.label}
            {index === 0 && <Arrow />}
          </Link>
        );
      })}
    </div>
  );
}

export function PageHero({ eyebrow, title, lead, photo, actions }: {
  eyebrow: string;
  title: string;
  lead: string;
  photo: Photo;
  actions?: Action[];
}) {
  return (
    <section className="bg-navy bg-hero text-slate-200">
      <div className="grid lg:grid-cols-[1.15fr_1fr]">
        <div className="flex items-center px-5 py-14 sm:px-8 lg:py-24 lg:pr-16 lg:pl-[max(2.5rem,calc((100vw-80rem)/2+2.5rem))]">
          <div className="rise max-w-2xl">
            <p className="mb-5 border-l-2 border-teal-light pl-3 text-sm font-medium text-teal-light">{eyebrow}</p>
            <h1 className="text-4xl font-semibold leading-[1.12] tracking-tight text-white lg:text-5xl">{title}</h1>
            <p className="mt-6 text-lg leading-relaxed">{lead}</p>
            {actions && (
              <div className="mt-9">
                <Actions items={actions} onDark />
              </div>
            )}
          </div>
        </div>
        <div className="relative min-h-64 lg:min-h-[28rem]">
          <Image src={photo.src} alt={photo.alt} fill preload sizes="(min-width: 1024px) 47vw, 100vw" className="object-cover" />
        </div>
      </div>
    </section>
  );
}

/** Heading in a narrow left column, content on the right. */
export function Split({ title, intro, children, tone = "white", id }: {
  title: string;
  intro?: string;
  children: React.ReactNode;
  tone?: "white" | "mist";
  id?: string;
}) {
  return (
    <section id={id} className={`section ${tone === "mist" ? "bg-mist" : "bg-white"}`}>
      <div className="shell grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
        <div>
          <h2 className="h-section">{title}</h2>
          {intro && <p className="mt-5 leading-relaxed">{intro}</p>}
        </div>
        <div>{children}</div>
      </div>
    </section>
  );
}

export function Prose({ paragraphs }: { paragraphs: string[] }) {
  return (
    <div className="space-y-5 text-lg leading-relaxed">
      {paragraphs.map((text) => (
        <p key={text}>{text}</p>
      ))}
    </div>
  );
}

export function RuledList({ items, columns = 2 }: { items: readonly string[]; columns?: 1 | 2 }) {
  return (
    <ul className={`grid gap-x-10 ${columns === 2 ? "sm:grid-cols-2" : ""}`}>
      {items.map((item) => (
        <li key={item} className="flex gap-3 border-b border-line py-3.5 text-ink">
          <span className="mt-2.5 h-1.5 w-1.5 shrink-0 bg-teal" aria-hidden="true" />
          {item}
        </li>
      ))}
    </ul>
  );
}

export function TitledGrid({ items }: { items: { title: string; body: string }[] }) {
  return (
    <dl className="grid gap-x-10 gap-y-9 sm:grid-cols-2">
      {items.map((item) => (
        <div key={item.title} className="border-t-2 border-navy pt-5">
          <dt className="font-display text-lg font-semibold text-ink">{item.title}</dt>
          <dd className="mt-2 leading-relaxed">{item.body}</dd>
        </div>
      ))}
    </dl>
  );
}

export function Steps({ items }: { items: readonly string[] }) {
  return (
    <ol>
      {items.map((item, index) => (
        <li key={item} className="grid grid-cols-[3.5rem_1fr] items-baseline border-b border-line py-5 first:pt-0">
          <span className="font-display text-2xl font-medium text-teal-ink tabular-nums">
            {String(index + 1).padStart(2, "0")}
          </span>
          <span className="text-lg text-ink">{item}</span>
        </li>
      ))}
    </ol>
  );
}

export function CategoryTable({ categories }: { categories: { title: string; items: string[] }[] }) {
  return (
    <div className="border-t border-navy">
      {categories.map((category) => (
        <div key={category.title} className="grid gap-3 border-b border-line py-6 md:grid-cols-[17rem_1fr] md:gap-10">
          <h3 className="text-lg font-semibold">{category.title}</h3>
          <ul className="flex flex-wrap gap-x-7 gap-y-2">
            {category.items.map((item) => (
              <li key={item} className="text-ink">{item}</li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}

export function CtaBand({ title, body, actions }: { title: string; body?: string; actions: Action[] }) {
  return (
    <section className="bg-navy-deep bg-cta py-16 lg:py-20">
      <div className="shell flex flex-col gap-9 lg:flex-row lg:items-center lg:justify-between">
        <div className="max-w-2xl">
          <h2 className="h-section text-white">{title}</h2>
          {body && <p className="mt-4 text-lg leading-relaxed text-slate-300">{body}</p>}
        </div>
        <div className="shrink-0">
          <Actions items={actions} onDark />
        </div>
      </div>
    </section>
  );
}
