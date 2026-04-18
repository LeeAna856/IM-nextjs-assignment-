import Image from "next/image";

export function AboutSection() {
  return (
    <section
      id="about"
      className="scroll-mt-24 px-4 py-14 sm:px-6 lg:px-8 lg:py-20"
    >
      <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-[0.92fr_1.08fr] lg:items-center">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-accent">
            About
          </p>
          <h2 className="mt-4 font-display text-3xl font-semibold tracking-tight text-accent-strong sm:text-4xl lg:text-5xl">
            A coffee shop page that stays clear and calm.
          </h2>

          <p className="mt-5 text-base leading-7 text-muted sm:text-lg">
            We keep the message short, the spacing generous, and the photos
            useful so visitors can understand the shop without hunting around.
          </p>

          <div className="mt-8 space-y-4">
            <div className="rounded-2xl border border-[rgba(58,36,24,0.08)] bg-surface p-5">
              <p className="text-sm font-semibold text-accent-strong">
                Easy to read
              </p>
              <p className="mt-2 text-sm leading-6 text-muted">
                Short sentences, strong headings, and enough breathing room.
              </p>
            </div>
            <div className="rounded-2xl border border-[rgba(58,36,24,0.08)] bg-surface p-5">
              <p className="text-sm font-semibold text-accent-strong">
                Easy to understand
              </p>
              <p className="mt-2 text-sm leading-6 text-muted">
                One clear message for the shop, the menu, and the visit details.
              </p>
            </div>
            <div className="rounded-2xl border border-[rgba(58,36,24,0.08)] bg-surface p-5">
              <p className="text-sm font-semibold text-accent-strong">
                Easy to trust
              </p>
              <p className="mt-2 text-sm leading-6 text-muted">
                Real photos from your public folder make the page feel grounded.
              </p>
            </div>
          </div>
        </div>

        <div className="overflow-hidden rounded-4xl border border-[rgba(58,36,24,0.08)] bg-surface shadow-[0_24px_60px_-40px_rgba(32,20,15,0.35)]">
          <div className="relative aspect-4/3">
            <Image
              src="/counter.jpg"
              alt="Coffee shop counter with warm lighting and pastries"
              fill
              sizes="(max-width: 1024px) 100vw, 45vw"
              className="object-cover"
            />
          </div>
          <div className="border-t border-[rgba(58,36,24,0.08)] p-5">
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-muted">
              Inside the shop
            </p>
            <p className="mt-2 text-sm leading-6 text-accent-strong">
              A welcoming counter, clear menu choices, and a calm place to wait.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
