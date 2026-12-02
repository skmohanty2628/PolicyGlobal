import { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumbs from '@/components/Breadcrumbs';

export const metadata: Metadata = {
  alternates: { canonical: '/about' },
  title: 'About PolicyRix',
  description: 'Learn about PolicyRix — our mission, editorial standards, and approach to verified global insurance and finance news.',
};

export default function AboutPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-10">
      <Breadcrumbs crumbs={[{ label: 'About' }]} />

      <div className="mt-6 mb-10 rounded-2xl p-8 text-white"
        style={{ background: 'linear-gradient(135deg, #0A1628 0%, #162444 100%)', border: '1px solid rgba(201,168,76,0.2)' }}>
        <p className="text-gold-400 font-mono text-xs uppercase tracking-widest mb-2">Who We Are</p>
        <h1 className="font-serif font-bold text-4xl">About PolicyRix</h1>
      </div>

      <div className="prose prose-lg max-w-none space-y-6 text-slate-700">
        <p className="text-lg leading-relaxed">
          <strong>PolicyRix</strong> helps people understand insurance and money decisions with plain-English guides, free calculators and original analysis. It is written and edited by Subham Mohanty, an analytics engineer with a Master&apos;s in AI and Business Analytics from the University of South Florida. He builds data pipelines and calculation tools for a living, and he applies that to insurance and finance: every number in a PolicyRix guide or calculator is recomputed in code before publishing, and every analysis shows its method and its limits.
        </p>
        <p>
          PolicyRix is educational. It is not financial advice, and the author is not a licensed financial adviser. See the <Link href="/masthead" className="underline">masthead</Link> for how we source and correct our work.
        </p>

        <h2 className="font-serif font-bold text-navy-900 text-2xl mt-8 mb-4" style={{ color: '#0A1628' }}>
          Our Editorial Standards
        </h2>
        <ul className="space-y-3">
          {[
            'Figures come from named public sources such as regulators, central banks, statistical agencies and company filings, and each guide or analysis lists them.',
            'We do not publish claims without a verifiable, named source.',
            'Every calculation is recomputed in code, and worked examples match the calculators.',
            'Our focus is original work: free calculators, plain-English guides and analysis with our own labelled calculations. Where we cover a news event, we link the original source and add what it means for readers.',
            'We clearly distinguish between news, analysis, and informational content, and state what the data cannot tell us.',
          ].map((item, i) => (
            <li key={i} className="flex items-start gap-3">
              <span className="mt-1 w-5 h-5 rounded-full flex-shrink-0 text-xs font-bold flex items-center justify-center text-navy-900"
                style={{ background: 'linear-gradient(135deg, #E0B84A, #F0D080)' }}>
                ✓
              </span>
              <span>{item}</span>
            </li>
          ))}
        </ul>

        <h2 className="font-serif font-bold text-navy-900 text-2xl mt-8 mb-4" style={{ color: '#0A1628' }}>
          Our Coverage
        </h2>
        <p>PolicyRix covers insurance, banking, mortgages and personal finance, mainly in the United States, with analysis that sometimes compares other markets such as the United Kingdom, India, Canada and Australia.</p>

        <h2 className="font-serif font-bold text-navy-900 text-2xl mt-8 mb-4" style={{ color: '#0A1628' }}>
          What You Will Find Here
        </h2>
        <ul className="list-disc pl-6 space-y-2">
          <li><strong>Analysis</strong> — our own calculations and comparisons built from published data, with a section on what the data cannot tell us.</li>
          <li><strong>Guides</strong> — plain-English explainers on how insurance, mortgages and personal finance products actually work. <Link href="/guides" className="underline">Browse guides</Link>.</li>
          <li><strong>Free tools</strong> — calculators for loan payments, life-insurance cover and deductible choices that run privately in your browser. <Link href="/tools" className="underline">Use the tools</Link>.</li>
        </ul>

        <h2 className="font-serif font-bold text-navy-900 text-2xl mt-8 mb-4" style={{ color: '#0A1628' }}>
          Corrections
        </h2>
        <p>If you spot an error, tell us at <a href="mailto:editorial@policyrix.com" className="underline">editorial@policyrix.com</a>. We correct confirmed mistakes promptly and note material changes on the article.</p>

        <h2 className="font-serif font-bold text-navy-900 text-2xl mt-8 mb-4" style={{ color: '#0A1628' }}>
          Advertising
        </h2>
        <p>PolicyRix may carry advertising in future. Advertisers will not influence what we publish, and any ads will be clearly labelled.</p>

        <div className="mt-8 flex gap-4 flex-wrap">
          <Link href="/masthead" className="px-5 py-2.5 rounded-lg font-bold text-sm text-navy-900"
            style={{ background: 'linear-gradient(135deg, #C9A84C, #E0B84A)' }}>
            Meet the Editorial Team
          </Link>
          <Link href="/contact" className="px-5 py-2.5 rounded-lg font-bold text-sm border text-slate-700"
            style={{ borderColor: '#CBD5E1' }}>
            Contact Us
          </Link>
          <Link href="/disclaimer" className="px-5 py-2.5 rounded-lg font-bold text-sm border text-slate-700"
            style={{ borderColor: '#CBD5E1' }}>
            Read Disclaimer
          </Link>
        </div>
      </div>
    </div>
  );
}