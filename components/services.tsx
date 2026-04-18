import Image from "next/image";

export function ServicesSection() {
  const menuItems = [
    {
      name: "Espresso Bar",
      image: "/ESPRESSO.jpg",
      description: "Simple espresso drinks for people who want one clear choice.",
    },
    {
      name: "Pastries",
      image: "/croissant.jpg",
      description: "Fresh croissants and bakery favorites that pair well with coffee.",
    },
    {
      name: "Sweet Treats",
      image: "/pastry.jpg",
      description: "A small pastry selection that keeps the menu easy to scan.",
    },
  ];

  return (
    <section
      id="menu"
      className="mt-30 px-4 pb-14 sm:px-6 lg:px-8 lg:pb-20"
    >
      <div className="mx-auto max-w-6xl">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.35em] text-accent">
            Menu
          </p>
          <h2 className="mt-4 font-display text-3xl font-semibold tracking-tight text-accent-strong sm:text-4xl lg:text-5xl">
            A few clear choices, nothing crowded.
          </h2>
          <p className="mt-5 text-base leading-7 text-muted sm:text-lg">
            The menu stays short so each option can breathe and the page never
            feels overloaded.
          </p>
        </div>

        <div className="mt-10 grid gap-6 lg:grid-cols-3">
          {menuItems.map((item) => (
            <article
              key={item.name}
              className="overflow-hidden rounded-4xl border border-[rgba(58,36,24,0.08)] bg-surface shadow-[0_20px_50px_-40px_rgba(32,20,15,0.35)]"
            >
              <div className="relative aspect-4/3">
                <Image
                  src={item.image}
                  alt={item.name}
                  fill
                  sizes="(max-width: 1024px) 100vw, 30vw"
                  className="object-cover"
                />
              </div>
              <div className="space-y-3 p-5">
                <h3 className="font-display text-2xl font-semibold text-accent-strong">
                  {item.name}
                </h3>
                <p className="text-sm leading-7 text-muted">{item.description}</p>
              </div>
            </article>
          ))}
        </div>

        <div
          id="visit"
          className="mt-14 grid gap-8 lg:grid-cols-[1.05fr_0.95fr] lg:items-start"
        >
          <div className="overflow-hidden rounded-4xl border border-[rgba(58,36,24,0.08)] bg-surface shadow-[0_20px_50px_-40px_rgba(32,20,15,0.35)]">
            <div className="relative aspect-4/3">
              <Image
                src="/seating.jpg"
                alt="Coffee shop seating with a warm, calm interior"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
          </div>

          <div className="space-y-6">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.3em] text-accent">
                Visit
              </p>
              <h3 className="mt-4 font-display text-3xl font-semibold tracking-tight text-accent-strong sm:text-4xl">
                Stop in for coffee, stay for the space.
              </h3>
              <p className="mt-4 text-base leading-7 text-muted">
                Open daily from 7:00 AM to 7:00 PM in Cebu City. Come in for a
                quick coffee or a slower sit-down break.
              </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-2xl border border-[rgba(58,36,24,0.08)] bg-surface p-5">
                <p className="text-xs uppercase tracking-[0.3em] text-muted">
                  Hours
                </p>
                <p className="mt-2 text-sm font-semibold leading-6 text-accent-strong">
                  Daily, 7:00 AM to 7:00 PM
                </p>
              </div>
              <div className="rounded-2xl border border-[rgba(58,36,24,0.08)] bg-surface p-5">
                <p className="text-xs uppercase tracking-[0.3em] text-muted">
                  Contact
                </p>
                <p className="mt-2 text-sm font-semibold leading-6 text-accent-strong">
                  hello@cascadjacoffee.com
                </p>
              </div>
            </div>

            <div className="rounded-2xl bg-accent px-6 py-5 text-surface">
              <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[#f7e8d8]">
                Good to know
              </p>
              <p className="mt-2 text-sm leading-7 text-[#f8ecde]">
                Quiet seating, pastries ready through the day, and a menu that
                stays easy to understand.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
