// Visible FAQ accordion. Pair it with faqPageNode() from lib/schema.js, fed the same
// items, so the FAQPage JSON-LD always matches what is on the page.
const ease = "ease-[cubic-bezier(0.16,1,0.3,1)]";
const goldCard =
  "bg-white rounded-xl shadow-[inset_0_0_0_0.789px_#EFB000,0px_3px_12px_-4px_rgba(0,0,0,0.07)]";
const lift = `group/card transition-[translate,scale,box-shadow,background-color] duration-300 ${ease} hover:-translate-y-1 hover:shadow-[inset_0_0_0_1.5px_#EFB000,0px_8px_20px_-6px_rgba(239,176,0,0.2)]`;
const revealUp = "reveal-on-scroll reveal-fade-up";

function ToggleIcon() {
  return (
    <span className="relative flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white shadow-[inset_0_0_0_0.394px_#f8bb18,0_0_0_0.394px_#f8bb18,0px_0px_15.775px_-7.099px_rgba(0,0,0,0.25)] transition-colors duration-300 group-open:bg-[#fff5d9]">
      <svg viewBox="0 0 22 22" aria-hidden="true" className={`h-5 w-5 transition-[rotate] duration-400 ${ease} group-open:rotate-180`} stroke="#000000" strokeWidth={2} strokeLinecap="round">
        <path d="M4 11H18" />
        <path d="M11 4V18" className={`origin-center transition-[scale] duration-400 [transform-box:fill-box] ${ease} group-open:scale-y-0`} />
      </svg>
    </span>
  );
}

export default function FaqSection({ faqs, heading = "Frequently Asked Questions", name = "page-faq" }) {
  return (
    <section aria-labelledby={`${name}-heading`} className="bg-[#FFFFFA] px-4 py-12 md:px-12 md:py-20">
      <div className="mx-auto flex max-w-5xl flex-col gap-8">
        <header className={`${revealUp} flex flex-col gap-2 text-center`}>
          <h2 id={`${name}-heading`} className="text-3xl font-semibold text-black md:text-[2.375rem] md:leading-[49px]">
            {heading}
          </h2>
        </header>
        <ul className="flex flex-col gap-4">
          {faqs.map((faq, index) => (
            <li key={faq.question} style={{ transitionDelay: `${(index % 5) * 70}ms` }} className={`${revealUp} ${goldCard} ${lift} overflow-hidden`}>
              <details name={name} open={index === 0} className="hrms-faq group">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 rounded-xl px-4 py-4 outline-none focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[#EFB000] sm:px-5 md:px-7 [&::-webkit-details-marker]:hidden">
                  <h3 className="text-base font-semibold text-black sm:text-lg md:text-xl">{faq.question}</h3>
                  <ToggleIcon />
                </summary>
                <p className="hrms-faq-answer px-4 pb-5 text-[15px] leading-[23px] text-[rgba(0,0,0,0.64)] sm:px-5 sm:text-base md:px-7 md:text-lg md:leading-[27px]">{faq.answer}</p>
              </details>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
