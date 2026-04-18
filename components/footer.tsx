export function Footer() {
  return (
    <footer
      id="contact"
      className="border-t border-[rgba(58,36,24,0.08)] bg-[#2a1911] px-4 py-10 text-[#f6eadf] sm:px-6 lg:px-8"
    >
      <div className="mx-auto grid max-w-6xl gap-8 md:grid-cols-3">
        <div>
          <h2 className="font-display text-2xl font-semibold tracking-tight text-[#ffe7cb]">
            Cascadja Coffee
          </h2>
          <p className="mt-4 max-w-sm text-sm leading-7 text-[#ccb8a5]">
            Coffee, pastries, and a calm place to sit for a little while.
          </p>
        </div>

        <div>
          <h3 className="text-sm font-semibold uppercase tracking-[0.3em] text-[#ffe7cb]">
            Hours
          </h3>
          <ul className="mt-4 space-y-3 text-sm text-[#ccb8a5]">
            <li>Daily: 7:00 AM to 7:00 PM</li>
            <li>Espresso bar and pastries</li>
            <li>Window seating and quiet corners</li>
          </ul>
        </div>

        <div>
          <h3 className="text-sm font-semibold uppercase tracking-[0.3em] text-[#ffe7cb]">
            Contact
          </h3>
          <ul className="mt-4 space-y-3 text-sm text-[#ccb8a5]">
            <li>Cebu City, Philippines</li>
            <li>+63 912 345 6789</li>
            <li>hello@cascadjacoffee.com</li>
          </ul>
        </div>
      </div>

      <div className="mx-auto mt-10 max-w-6xl border-t border-white/10 pt-5 text-sm text-[#9c856f]">
        <p>
          Copyright {new Date().getFullYear()} Cascadja Coffee. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
