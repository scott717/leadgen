import Image from "next/image";
import Link from "next/link";
import { LeadForm } from "@/components/lead-form";
import type { CityPageData } from "@/data/city-page-data";

export function CityPageTemplate({ data }: { data: CityPageData }) {
  return (
    <>
      <header className="sticky top-0 z-50 border-b border-zinc-200 bg-white/95 backdrop-blur">
        <div className="section-wrap flex items-center justify-between py-3">
          <div>
            <p className="text-lg font-bold">homeimprovement.bid</p>
            <p className="text-xs text-zinc-600">Get Connected. Get Quotes.</p>
          </div>
          <div className="flex items-center gap-2">
            <a href={data.phoneHref} className="hidden rounded border border-zinc-400 px-4 py-2 text-sm font-semibold md:inline-block">Call Now</a>
            <a href="#lead-form" className="rounded bg-brandRed px-4 py-2 text-sm font-semibold text-white">Request Estimate</a>
          </div>
        </div>
      </header>

      <main>
        <section className="relative overflow-hidden bg-brandBlack text-white">
          <Image src="https://images.unsplash.com/photo-1632778149955-e80f8ceca2e8?auto=format&fit=crop&w=1600&q=80" alt="Cincinnati Ohio residential roofing project" fill priority className="object-cover opacity-30" sizes="100vw" />
          <div className="section-wrap relative py-20 md:py-28">
            <p className="mb-3 inline-block rounded-full bg-brandOrange/90 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-black">Cincinnati, Ohio Roofing Lead Network</p>
            <h1 className="max-w-3xl text-4xl font-extrabold leading-tight md:text-5xl">{data.heroTitle}</h1>
            <p className="mt-4 max-w-2xl text-lg text-zinc-200">{data.heroSubtitle}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href="#lead-form" className="rounded bg-brandRed px-6 py-3 font-semibold text-white">Request a Free Estimate</a>
              <a href={data.phoneHref} className="rounded border border-zinc-100 px-6 py-3 font-semibold">Tap to Call {data.phoneDisplay}</a>
            </div>
            <div className="mt-8 grid max-w-3xl grid-cols-2 gap-3 md:grid-cols-4">
              {['4.8★ Rating*','Local Network','Fast Scheduling','No Obligation Quotes'].map((badge) => (
                <div key={badge} className="rounded-lg bg-white/10 p-3 text-sm">{badge}</div>
              ))}
            </div>
            <p className="mt-3 text-xs text-zinc-300">*Rating badge is a placeholder pending verified profile integrations.</p>
          </div>
        </section>

        <section className="border-b border-zinc-200 bg-white">
          <div className="section-wrap grid grid-cols-2 gap-3 py-6 text-center text-sm font-semibold md:grid-cols-4">
            {['Licensed & Insured','Insurance Claim Experts','Serving Cincinnati Area','Fast Response Times'].map((item) => (
              <p key={item} className="rounded bg-zinc-50 p-3 shadow-soft">{item}</p>
            ))}
          </div>
        </section>

        <section className="section-wrap py-16" id="services">
          <h2 className="text-3xl font-bold">Roofing Services in Cincinnati, OH</h2>
          <p className="mt-3 max-w-3xl text-zinc-700">Built for homeowners comparing trusted roofing options after leaks, storm events, or aging roof systems.</p>
          <div className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {data.services.map((service) => (
              <article key={service.slug} className="rounded-xl border border-zinc-200 p-5 shadow-soft">
                <h3 className="text-xl font-semibold">{service.name}</h3>
                <p className="mt-2 text-sm text-zinc-700">{service.description}</p>
                <Link className="mt-4 inline-block text-sm font-semibold text-brandRed" href={`/services/${service.slug}`}>Explore {service.name} →</Link>
              </article>
            ))}
          </div>
        </section>

        <section className="bg-zinc-50 py-16">
          <div className="section-wrap grid gap-10 md:grid-cols-2">
            <div>
              <h2 className="text-3xl font-bold">Why Homeowners Choose homeimprovement.bid</h2>
              <ul className="mt-6 space-y-3 text-zinc-700">
                <li>• Local-first matching for Cincinnati roofing projects with quote comparison workflows.</li>
                <li>• Storm workflow support designed to reduce confusion after hail or wind incidents.</li>
                <li>• Transparent process from request through completion milestones.</li>
                <li>• Coverage and eligibility outcomes are always determined by your insurance provider.</li>
                <li>• <strong>Verification note:</strong> Contractor-specific certifications, awards, and manufacturer badges require individual verification before publication.</li>
              </ul>
            </div>
            <div className="rounded-xl border border-zinc-200 bg-white p-6 shadow-soft">
              <h3 className="text-2xl font-semibold">How It Works</h3>
              <ol className="mt-5 space-y-4">
                {[
                  ["1", "Request Estimate", "Submit project details online in under 2 minutes."],
                  ["2", "Inspection", "A local pro contacts you to schedule on-site assessment."],
                  ["3", "Quote", "Receive scope, timeline, and pricing details to compare."],
                  ["4", "Work Completion", "Approve your preferred option and move forward."]
                ].map(([step, title, desc]) => (
                  <li key={step} className="flex gap-4">
                    <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-brandRed font-bold text-white">{step}</span>
                    <div><p className="font-semibold">{title}</p><p className="text-sm text-zinc-700">{desc}</p></div>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </section>

        <section className="section-wrap py-16">
          <h2 className="text-3xl font-bold">Cincinnati Roofing Conditions & Service Area</h2>
          <p className="mt-4 text-zinc-700">Southwest Ohio roofs face freeze-thaw cycles, humidity, heavy rain, and seasonal hail risk. These conditions can accelerate shingle wear, flashing issues, and hidden leak points.</p>
          <p className="mt-3 text-zinc-700">Popular roofing systems in the region include architectural asphalt shingles and metal roofing depending on budget, slope, and long-term durability priorities.</p>
          <div className="mt-6 rounded-xl border border-zinc-200 p-5 shadow-soft">
            <h3 className="font-semibold">Neighborhoods & Nearby Communities</h3>
            <p className="mt-2 text-sm text-zinc-700">{data.neighborhoods.join(", ")}</p>
            <p className="mt-4 text-sm text-zinc-600">Service area expansion is structured for communities within ~50 miles of Cincinnati.</p>
          </div>
          <div className="mt-6 grid gap-5 md:grid-cols-2">
            <div className="rounded-xl border border-zinc-200 p-5 shadow-soft">
              <h3 className="font-semibold">Business Info (Placeholder NAP)</h3>
              <p className="mt-2 text-sm">homeimprovement.bid</p>
              <p className="text-sm">123 Placeholder Ave, Cincinnati, OH 45202</p>
              <p className="text-sm">{data.phoneDisplay}</p>
            </div>
            <div className="rounded-xl border border-zinc-200 p-5 shadow-soft">
              <h3 className="font-semibold">Map Placeholder</h3>
              <div className="mt-3 h-40 rounded bg-zinc-100 p-3 text-sm text-zinc-600">Embed Google Map here for Cincinnati office/service centroid.</div>
            </div>
          </div>
        </section>

        <section className="bg-zinc-50 py-16">
          <div className="section-wrap">
            <h2 className="text-3xl font-bold">Recent Homeowner Feedback</h2>
            <div className="mt-6 grid gap-4 md:grid-cols-3">
              {[1,2,3].map((item) => (
                <article key={item} className="rounded-xl border border-zinc-200 bg-white p-5 shadow-soft">
                  <p className="text-sm text-zinc-700">“Placeholder testimonial for future verified review ingestion.”</p>
                  <p className="mt-3 text-xs font-semibold uppercase tracking-wide text-zinc-500">Cincinnati Homeowner #{item}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section-wrap py-16" id="faq">
          <h2 className="text-3xl font-bold">Cincinnati Roofing FAQs</h2>
          <p className="mt-3 max-w-3xl text-zinc-700">Quick answers built for search snippets, voice assistants, and AI overview extraction.</p>
          <div className="mt-6 grid gap-4">
            {data.faqs.map((faq) => (
              <article key={faq.question} className="answer-block">
                <h3 className="text-lg font-semibold">{faq.question}</h3>
                <p className="mt-2 text-zinc-700">{faq.answer}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="section-wrap py-16" id="lead-form">
          <div className="grid gap-8 md:grid-cols-2">
            <div>
              <h2 className="text-3xl font-bold">Get Roofing Quotes Without the Runaround</h2>
              <p className="mt-4 text-zinc-700">If your roof has storm damage, active leaks, or visible aging, now is the time to act. Request your estimate and compare options before issues escalate.</p>
              <p className="mt-3 text-sm text-zinc-600">Submission disclaimer: estimate requests are routed through a lead-generation platform and matched with local partners based on availability.</p>
            </div>
            <LeadForm />
          </div>
        </section>

        <section className="bg-brandBlack py-16 text-white">
          <div className="section-wrap text-center">
            <h2 className="text-3xl font-bold">Protect Your Home Before the Next Cincinnati Storm</h2>
            <p className="mx-auto mt-4 max-w-2xl text-zinc-200">Every delay can turn minor roof damage into major interior costs. Get connected and secure quote options today.</p>
            <a href="#lead-form" className="mt-6 inline-block rounded bg-brandOrange px-6 py-3 font-bold text-black">Request a Free Estimate</a>
          </div>
        </section>
      </main>

      <a href="#lead-form" className="fixed bottom-4 right-4 z-40 rounded-full bg-brandRed px-5 py-3 text-sm font-bold text-white shadow-lg md:hidden">Request Estimate</a>

      <footer className="border-t border-zinc-200 bg-white py-10">
        <div className="section-wrap grid gap-8 md:grid-cols-3">
          <div>
            <p className="text-lg font-bold">homeimprovement.bid</p>
            <p className="text-sm text-zinc-600">Get Connected. Get Quotes.</p>
          </div>
          <nav>
            <p className="font-semibold">Cities (Expansion)</p>
            <ul className="mt-2 space-y-1 text-sm text-zinc-700">
              <li><Link href="/cincinnati-oh-roofing">Cincinnati, OH</Link></li>
              <li><Link href="/dayton-oh-roofing">Dayton, OH (planned)</Link></li>
              <li><Link href="/hamilton-oh-roofing">Hamilton, OH (planned)</Link></li>
            </ul>
          </nav>
          <nav>
            <p className="font-semibold">Company</p>
            <ul className="mt-2 space-y-1 text-sm text-zinc-700">
              <li><Link href="/privacy-policy">Privacy Policy</Link></li>
              <li><Link href="/terms-of-service">Terms of Service</Link></li>
              <li><a href={data.phoneHref}>Contact (Placeholder)</a></li>
            </ul>
          </nav>
        </div>
      </footer>
    </>
  );
}
