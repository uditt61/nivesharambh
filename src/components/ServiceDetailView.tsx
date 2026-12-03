import Link from 'next/link';
import { getServiceBySlug } from '@/data/services';

export function ServiceDetailView({ slug }: { slug: string }) {
  const srv = getServiceBySlug(slug);
  const primaryHref =
    srv.slug === 'demat-trading'
      ? '/open-demat-account'
      : srv.slug === 'mutual-funds-sip'
        ? '/start-your-sip'
        : '/contact';

  return (
    <main id="main" className="overflow-hidden bg-ivory text-ink">
      <section className="overflow-hidden bg-linear-to-br from-ivory via-ivory to-soft-orange pt-[142px] pb-[76px]">
        <div className="mx-auto w-full max-w-[1320px] px-5 sm:px-8 lg:px-12">
          <div className="mb-8 flex flex-wrap items-center gap-2 text-[12px] text-muted-ink">
            <Link href="/" className="font-bold text-brand">
              Home
            </Link>
            <span aria-hidden="true">/</span>
            <Link href="/services" className="font-bold text-brand">
              Services
            </Link>
            <span aria-hidden="true">/</span>
            <span>{srv.title}</span>
          </div>

          <div className="grid grid-cols-1 items-center gap-[clamp(36px,7vw,96px)] md:grid-cols-[minmax(0,1fr)_minmax(340px,0.78fr)]">
            <div>
              <span className="inline-flex items-center gap-2 text-[12px] font-extrabold tracking-[0.16em] text-brand uppercase before:h-px before:w-7 before:bg-current">
                {srv.heroKicker}
              </span>
              <h1 className="mt-4.5 mb-5.5 max-w-[13ch] text-[clamp(2.8rem,5.2vw,5.2rem)] leading-[0.96] font-bold tracking-[-0.045em] text-ink">
                {srv.heroTitlePlain}{' '}
                <em className="font-serif font-normal italic">{srv.heroTitleEm}</em>
              </h1>
              <p className="max-w-[60ch] text-[clamp(16px,1.4vw,18.5px)] leading-[1.75] text-[#57534E]">
                {srv.heroLede}
              </p>
              <div className="mt-7 flex flex-wrap gap-3">
                <Link
                  className="inline-flex items-center gap-2 rounded-xl bg-ink px-6.5 py-4 text-[15.5px] font-bold text-white transition-colors hover:bg-brand"
                  href={primaryHref}
                >
                  Get Started &rarr;
                </Link>
                <Link
                  className="inline-flex items-center gap-2 rounded-xl border-[1.5px] border-border bg-white px-6.5 py-4 text-[15.5px] font-bold text-ink transition-colors hover:border-brand hover:text-brand"
                  href="/calculators"
                >
                  Explore Calculators
                </Link>
              </div>
              <p className="mt-4.5 flex max-w-[58ch] items-start gap-2.5 text-[11.5px] leading-[1.55] text-muted-ink">
                <span className="grid h-4.5 w-4.5 shrink-0 place-items-center rounded-full border border-ink/20 font-serif text-[11px] text-ink">
                  i
                </span>
                <span>{srv.heroNote}</span>
              </p>
            </div>

            <div className="relative min-h-[490px] overflow-hidden rounded-[30px] bg-ink shadow-[0_34px_86px_rgba(23,23,23,0.18)]">
              <img
                src={srv.image}
                alt={srv.title}
                className="absolute inset-0 h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-linear-to-t from-ink/80 via-transparent to-transparent" />
              <div className="absolute inset-x-7 bottom-7 z-10 text-white">
                <span className="text-[10px] font-extrabold tracking-[0.14em] text-peach-pale uppercase">
                  {srv.visualTag}
                </span>
                <strong className="mt-2.5 block max-w-[16ch] font-serif text-[30px] leading-[1.1] font-normal italic">
                  {srv.visualQuote}
                </strong>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-ink text-white">
        <div className="mx-auto grid w-full max-w-[1320px] grid-cols-1 divide-y divide-white/12 px-5 sm:px-8 md:grid-cols-3 md:divide-x md:divide-y-0 lg:px-12">
          {srv.proof.map(([title, desc]) => (
            <div key={title} className="flex min-h-[112px] flex-col justify-center px-5 py-6 md:px-8">
              <strong className="text-[15px]">{title}</strong>
              <span className="mt-1.5 text-[12px] leading-normal text-white/70">{desc}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="py-[clamp(68px,8.5vw,118px)]">
        <div className="mx-auto w-full max-w-[1320px] px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 items-start gap-[clamp(32px,7vw,96px)] md:grid-cols-[0.72fr_1.28fr]">
            <div className="md:sticky md:top-[120px]">
              <span className="inline-flex items-center gap-2 text-[12px] font-extrabold tracking-[0.16em] text-brand uppercase before:h-px before:w-7 before:bg-current">
                Structured Approach
              </span>
              <h2 className="mt-3.5 mb-4.5 text-[clamp(2.2rem,3.8vw,3.8rem)] leading-none font-bold tracking-[-0.04em] text-ink">
                {srv.introTitle}
              </h2>
              <p className="leading-[1.75] text-muted-ink">{srv.introCopy}</p>
              <Link
                className="mt-5.5 inline-flex items-center gap-2 text-[14.5px] font-bold text-brand"
                href="/contact"
              >
                Discuss your goals with our desk &rarr;
              </Link>
            </div>
            <div className="grid gap-3.5">
              {srv.values.map(([num, title, desc]) => (
                <div
                  key={num}
                  className="reveal-item rounded-[19px] border border-border bg-linear-to-br from-white to-soft-orange p-6.5"
                >
                  <span className="text-[10px] font-extrabold tracking-[0.12em] text-brand uppercase">
                    {num}
                  </span>
                  <h3 className="mt-2.5 mb-2 text-[20px] font-bold text-ink">{title}</h3>
                  <p className="text-[13.5px] leading-[1.7] text-muted-ink">{desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-ink py-[clamp(68px,8.5vw,118px)] text-white">
        <div className="mx-auto w-full max-w-[1320px] px-5 sm:px-8 lg:px-12">
          <div className="mb-11 grid grid-cols-1 items-end gap-10 md:grid-cols-[0.75fr_1.25fr]">
            <div>
              <span className="mb-3 inline-flex items-center gap-2 text-[11.5px] font-extrabold tracking-[0.16em] text-peach-light uppercase">
                How It Works
              </span>
              <h2 className="max-w-[15ch] text-[clamp(2.1rem,4vw,3.8rem)] leading-none font-bold tracking-[-0.04em] text-white">
                Three clear steps{' '}
                <em className="font-serif font-normal italic">from discovery to execution.</em>
              </h2>
            </div>
            <p className="max-w-[58ch] leading-[1.75] text-white/75">
              Every engagement follows a transparent sequence so you know what happens at each
              stage.
            </p>
          </div>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            {srv.process.map(([title, desc], idx) => (
              <div
                key={title}
                className="flex min-h-[250px] flex-col rounded-[21px] border border-white/14 bg-white/5 p-7"
              >
                <span className="font-serif text-[38px] text-peach-light italic">
                  {String(idx + 1).padStart(2, '0')}
                </span>
                <h3 className="mt-auto mb-2.5 text-[20px] font-bold text-white">{title}</h3>
                <p className="text-[13.5px] leading-[1.7] text-white/75">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-soft-orange py-[clamp(68px,8.5vw,118px)]">
        <div className="mx-auto w-full max-w-[1320px] px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 gap-4.5 md:grid-cols-2">
            <div className="rounded-[22px] border border-border bg-white p-[clamp(25px,4vw,38px)]">
              <h3 className="mb-4.5 text-[23px] font-bold text-ink">Who This Helps Most</h3>
              <ul className="grid gap-3">
                {srv.fitFor.map((item) => (
                  <li key={item} className="flex gap-3 text-[13.5px] leading-[1.6] text-muted-ink">
                    <span className="grid h-5.5 w-5.5 shrink-0 place-items-center rounded-full bg-soft-orange font-extrabold text-brand">
                      &#10003;
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-[22px] border border-border bg-white p-[clamp(25px,4vw,38px)]">
              <h3 className="mb-4.5 text-[23px] font-bold text-ink">
                Key Things to Keep in View
              </h3>
              <ul className="grid gap-3">
                {srv.consider.map((item) => (
                  <li key={item} className="flex gap-3 text-[13.5px] leading-[1.6] text-muted-ink">
                    <span className="grid h-5.5 w-5.5 shrink-0 place-items-center rounded-full bg-soft-orange font-extrabold text-brand">
                      &#10003;
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {srv.faqs.length > 0 && (
        <section className="py-[clamp(68px,8.5vw,118px)]">
          <div className="mx-auto w-full max-w-[1320px] px-5 sm:px-8 lg:px-12">
            <div className="mb-11 grid grid-cols-1 items-end gap-10 md:grid-cols-[0.75fr_1.25fr]">
              <div>
                <span className="inline-flex items-center gap-2 text-[12px] font-extrabold tracking-[0.16em] text-brand uppercase before:h-px before:w-7 before:bg-current">
                  Common Questions
                </span>
                <h2 className="mt-3 max-w-[15ch] text-[clamp(2.1rem,4vw,3.8rem)] leading-none font-bold tracking-[-0.04em] text-ink">
                  Questions before <em className="font-serif font-normal italic">you decide.</em>
                </h2>
              </div>
              <p className="max-w-[58ch] leading-[1.75] text-muted-ink">
                Clear answers to common questions around {srv.title}.
              </p>
            </div>
            <div className="mx-auto max-w-[900px] border-t border-border">
              {srv.faqs.map(([q, a]) => (
                <details key={q} className="group border-b border-border">
                  <summary className="relative flex min-h-[76px] cursor-pointer list-none items-center py-5 pr-12 text-[16px] font-bold text-ink">
                    {q}
                    <span className="absolute right-1 grid h-7.5 w-7.5 place-items-center rounded-full border border-border transition-all group-open:rotate-45 group-open:bg-ink group-open:text-white">
                      +
                    </span>
                  </summary>
                  <p className="max-w-[74ch] pr-12 pb-5.5 text-[14px] leading-[1.75] text-muted-ink">
                    {a}
                  </p>
                </details>
              ))}
            </div>
            <div className="mt-8 rounded-2xl border border-ink/10 bg-[#F5F2EB] px-6 py-5 text-[11.5px] leading-[1.7] text-muted-ink">
              <strong>Disclosure:</strong> {srv.disclaimer}
            </div>
          </div>
        </section>
      )}

      <section className="bg-soft-orange py-[clamp(68px,8.5vw,118px)]">
        <div className="mx-auto w-full max-w-[1320px] px-5 sm:px-8 lg:px-12">
          <div className="mb-11 grid grid-cols-1 items-end gap-10 md:grid-cols-[0.75fr_1.25fr]">
            <div>
              <span className="inline-flex items-center gap-2 text-[12px] font-extrabold tracking-[0.16em] text-brand uppercase before:h-px before:w-7 before:bg-current">
                Related Services
              </span>
              <h2 className="mt-3 max-w-[15ch] text-[clamp(2.1rem,4vw,3.8rem)] leading-none font-bold tracking-[-0.04em] text-ink">
                Explore connected <em className="font-serif font-normal italic">solutions.</em>
              </h2>
            </div>
            <p className="max-w-[58ch] leading-[1.75] text-muted-ink">
              Coordinate this service alongside your broader financial plan.
            </p>
          </div>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            {srv.related.map((relSlug) => {
              const rel = getServiceBySlug(relSlug);
              return (
                <Link
                  key={rel.slug}
                  className="flex min-h-[210px] flex-col rounded-[20px] border border-border bg-white p-6.5 transition-all duration-200 hover:-translate-y-1 hover:shadow-soft"
                  href={`/${rel.slug}`}
                >
                  <span className="text-[10px] font-extrabold tracking-[0.12em] text-brand uppercase">
                    {rel.category}
                  </span>
                  <h3 className="mt-auto mb-2.5 text-[21px] font-bold text-ink">{rel.title}</h3>
                  <p className="text-[13px] leading-[1.6] text-muted-ink">{rel.bentoSummary}</p>
                </Link>
              );
            })}
          </div>
        </div>
      </section>
    </main>
  );
}
