import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Workflow — How We Work | RUSTEAK DOT Jodhpur",
  description:
    "Discover RUSTEAK DOT's 6-step bespoke furniture process: from sharing your requirements and video space walkthrough to measurements, quotation, artisanal production, and quality-checked delivery.",
};

interface WorkflowStage {
  num: string;
  phase: string;
  title: string;
  desc: string;
  deliverable: string;
}

const workflowStages: WorkflowStage[] = [
  {
    num: "01",
    phase: "Discovery",
    title: "Share Your Requirements",
    desc: "Tell us what you're looking for through design references, inspiration pictures, sketches, or simply an idea. Share your preferred style, purpose, and any specific requirements.",
    deliverable: "References, Inspiration & Functional Brief",
  },
  {
    num: "02",
    phase: "Space Audit",
    title: "Let's Understand Your Space",
    desc: "We'll arrange an initial video call to understand your space, discuss your needs, and evaluate whether your selected furniture is the right fit. We'll also need clear pictures and a short video of the space from different angles.",
    deliverable: "Video Consultation & Multi-Angle Space Review",
  },
  {
    num: "03",
    phase: "Engineering",
    title: "Measurements & Design Guidance",
    desc: "We'll guide you step by step on how to take and share the required measurements. Based on your space and preferences, we'll suggest suitable designs, dimensions, materials, and finishes.",
    deliverable: "Guided Sizing, Wood & Finish Recommendations",
  },
  {
    num: "04",
    phase: "Approval",
    title: "Design Finalization & Quotation",
    desc: "Once the design and specifications are finalized, we'll share a detailed quotation for your approval. Production begins once the design, dimensions, and pricing are confirmed.",
    deliverable: "Locked Specification Sheet & Formal Quote",
  },
  {
    num: "05",
    phase: "Atelier Craft",
    title: "Craftsmanship & Production",
    desc: "Our skilled artisans bring your approved design to life with attention to detail and workmanship. Every piece is crafted according to the finalized dimensions and specifications.",
    deliverable: "Precision Joinery & Jodhpur Workshop Execution",
  },
  {
    num: "06",
    phase: "Dispatch",
    title: "Quality Check & Delivery",
    desc: "Before dispatch, every piece goes through a quality check for dimensions, finish, and workmanship. Once approved, your customized furniture is prepared for delivery.",
    deliverable: "Final QC Sign-Off & Padded Transit",
  },
];

export default function WorkflowPage() {
  return (
    <main className="min-h-screen bg-[#faf9f6] text-ink pb-24">
      {/* ── Top Breadcrumb & Return to 360° Studio Bar ── */}
      <div className="border-b border-hairline/80 bg-white/90 backdrop-blur-xs sticky top-0 z-40">
        <div className="mx-auto max-w-[1540px] px-4 sm:px-8 lg:px-12 py-2.5 sm:py-3 flex items-center justify-between gap-2 text-xs">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 sm:gap-2 text-ink-muted hover:text-gold-dark font-medium transition-colors group shrink-0"
          >
            <span className="text-sm transition-transform group-hover:-translate-x-1">←</span>
            <span className="uppercase tracking-widest text-[10px] sm:text-[11px] font-semibold">
              Back to 360° Studio
            </span>
          </Link>

          <div className="flex items-center gap-1.5 sm:gap-2 text-[10px] sm:text-[11px] uppercase tracking-wider text-ink-faint">
            <Link href="/" className="hover:text-gold-dark hidden sm:inline">
              Home
            </Link>
            <span className="hidden sm:inline">/</span>
            <span className="text-gold-dark font-semibold">Workflow &mdash; How We Work</span>
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-[1540px] px-5 sm:px-8 lg:px-12 pt-8 sm:pt-14">
        {/* ── Editorial Process Hero ── */}
        <div className="pb-10 border-b border-hairline flex flex-col lg:flex-row lg:items-end justify-between gap-8">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 text-[10px] uppercase tracking-[0.3em] font-semibold text-gold-dark mb-3">
              <span className="w-2 h-2 rounded-full bg-gold-dark" />
              <span>BESPOKE COMMISSION PROCESS</span>
            </div>

            <h1 className="font-heading text-3xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-ink leading-[1.08]">
              Workflow &mdash;
              <br />
              <span className="font-normal italic font-serif text-gold-dark">
                How We Work.
              </span>
            </h1>

            <p className="mt-4 text-xs sm:text-sm lg:text-base text-ink-muted leading-relaxed font-serif italic max-w-xl">
              From your very first reference image or rough idea to final quality-checked delivery &mdash; a clear, structured 6-step journey designed around your space.
            </p>
          </div>

          <div className="flex items-center gap-4 shrink-0 bg-white border border-hairline px-5 py-4 rounded-sm shadow-2xs">
            <div className="font-numeric text-3xl font-bold text-gold-dark">06</div>
            <div className="h-8 w-[1px] bg-hairline" />
            <div className="text-xs">
              <span className="font-semibold text-ink block uppercase tracking-wider text-[10px]">
                Transparent Stages
              </span>
              <span className="text-ink-muted">No guesswork, no carpenter hassle</span>
            </div>
          </div>
        </div>

        {/* ── 6-Step Architectural Timeline Grid ── */}
        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {workflowStages.map((stage, idx) => (
            <div
              key={stage.num}
              className="relative p-7 sm:p-8 rounded-sm border bg-white text-ink border-hairline shadow-2xs hover:border-gold/60 flex flex-col justify-between transition-all duration-300 hover:shadow-xl"
            >
              <div>
                {/* Top Step Number & Phase Pill */}
                <div className="flex items-center justify-between pb-4 border-b border-hairline/80">
                  <span className="font-numeric text-2xl sm:text-3xl font-bold tracking-tight text-gold-dark">
                    {stage.num}.
                  </span>
                  <span className="text-[10px] uppercase tracking-[0.2em] font-semibold px-2.5 py-1 rounded-full border text-ink-faint border-hairline bg-[#faf8f5]">
                    {stage.phase}
                  </span>
                </div>

                {/* Title */}
                <h2 className="mt-5 font-heading text-xl sm:text-2xl font-bold leading-snug text-ink">
                  {stage.title}
                </h2>

                {/* Description */}
                <p className="mt-3 text-xs sm:text-sm leading-relaxed text-ink-muted">
                  {stage.desc}
                </p>
              </div>

              {/* Deliverable Footer */}
              <div className="mt-6 pt-4 border-t border-hairline/70 text-gold-dark text-[11px] flex items-center justify-between gap-2">
                <span className="font-medium">{stage.deliverable}</span>
                <span className="font-numeric font-bold opacity-60">0{idx + 1}/06</span>
              </div>
            </div>
          ))}
        </div>

        {/* ── Start Step 01 CTA Banner ── */}
        <div className="mt-14 bg-gradient-to-r from-[#181714] via-[#24221d] to-[#181714] text-white p-8 sm:p-12 rounded-sm border border-gold/30 shadow-xl flex flex-col lg:flex-row items-center justify-between gap-8">
          <div className="max-w-xl text-center lg:text-left">
            <span className="text-[10px] uppercase tracking-[0.3em] font-semibold text-gold block mb-2">
              READY FOR STEP 01?
            </span>
            <h2 className="font-heading text-2xl sm:text-3xl font-bold text-white leading-snug">
              Share Your Reference Image or Idea Today.
            </h2>
            <p className="mt-2 text-xs sm:text-sm text-white/75 font-serif italic leading-relaxed">
              Send your inspiration photos or rough dimensions on WhatsApp and we&rsquo;ll schedule your initial video space walkthrough.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-center gap-3 shrink-0 w-full lg:w-auto">
            <a
              href="https://wa.me/919530182514?text=Hello%20RUSTEAK%20DOT,%20I%20would%20like%20to%20start%20Step%2001%20and%20share%20my%20furniture%20requirements."
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto h-12 px-7 rounded-full bg-[#25D366] hover:bg-[#20bd5a] text-white flex items-center justify-center gap-2 text-xs uppercase tracking-wider font-semibold transition-all shadow-md"
            >
              <span>Start Step 01 on WhatsApp &rarr;</span>
            </a>
            <Link
              href="/catalog"
              className="w-full sm:w-auto h-12 px-7 rounded-full border border-white/30 hover:border-gold text-white hover:text-gold flex items-center justify-center text-xs uppercase tracking-wider font-semibold transition-all bg-white/5"
            >
              <span>Browse E-Catalog</span>
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}
