import Image from "next/image";

export function HeroSection() {
  return (
    <section
      id="hero"
      className="px-4 pb-14 pt-10 sm:px-6 lg:px-8 lg:pb-20 lg:pt-14"
    >
      <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-[1fr_0.95fr] lg:items-center">
        <div className="max-w-2xl">
          <p className="inline-flex rounded-full border border-[rgba(58,36,24,0.1)] bg-surface px-4 py-2 text-xs font-semibold uppercase tracking-[0.22em] text-accent-strong">
            Simple coffee shop landing page
          </p>

          <h1 className="mt-6 max-w-xl font-display text-4xl font-semibold tracking-tight text-accent-strong sm:text-5xl lg:text-6xl">
            Coffee, pastries, and a calm place to slow down.
          </h1>

          <p className="mt-5 max-w-xl text-base leading-7 text-muted sm:text-lg">
            A clean one-page layout that keeps the message easy to read and uses
            your own photos to show the shop without feeling crowded.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a
              href="#menu"
              className="inline-flex items-center justify-center rounded-full bg-accent px-6 py-3 text-sm font-semibold text-surface transition hover:bg-accent-strong"
            >
              See the menu
            </a>
            <a
              href="#visit"
              className="inline-flex items-center justify-center rounded-full border border-[rgba(58,36,24,0.14)] bg-surface px-6 py-3 text-sm font-semibold text-accent-strong transition hover:border-[rgba(58,36,24,0.25)] hover:bg-white"
            >
              Plan your visit
            </a>
          </div>

          <div className="mt-8 grid gap-3 sm:grid-cols-3">
            <span className="rounded-2xl border border-[rgba(58,36,24,0.08)] bg-surface px-4 py-3 text-sm font-medium text-accent-strong">
              Espresso
            </span>
            <span className="rounded-2xl border border-[rgba(58,36,24,0.08)] bg-surface px-4 py-3 text-sm font-medium text-accent-strong">
              Fresh pastries
            </span>
            <span className="rounded-2xl border border-[rgba(58,36,24,0.08)] bg-surface px-4 py-3 text-sm font-medium text-accent-strong">
              Quiet seating
            </span>
          </div>
        </div>

        <div className="overflow-hidden rounded-4xl border border-[rgba(58,36,24,0.08)] bg-surface shadow-[0_24px_60px_-40px_rgba(32,20,15,0.35)]">
          <div className="relative aspect-4/3">
            <Image
              src="/coffee1.jpg"
              alt="Iced coffee on a quiet table"
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 45vw"
              className="object-cover"
            />
          </div>
          <div className="border-t border-[rgba(58,36,24,0.08)] p-5">
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-muted">
              Featured photo
            </p>
            <p className="mt-2 text-sm leading-6 text-accent-strong">
              A simple first look at the shop: one clear image, one clear
              message.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
