import { Metadata } from 'next';
import Breadcrumbs from '@/components/Breadcrumbs';
import DepositInsuranceCalculator from '@/components/tools/DepositInsuranceCalculator';
import Explainer from './explainer';

const TITLE = 'FDIC and NCUA Deposit Insurance Coverage Calculator';
const DESC = 'Check how much of your money at one bank or credit union is insured, category by category: single, joint, trust and payable on death, IRA and business accounts, using the $250,000 limit and the $1.25 million trust cap.';

export const metadata: Metadata = {
  title: TITLE,
  description: DESC,
  alternates: { canonical: '/tools/deposit-insurance-coverage-calculator' },
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'WebApplication',
  name: TITLE,
  description: DESC,
  url: 'https://www.policyrix.com/tools/deposit-insurance-coverage-calculator',
  applicationCategory: 'FinanceApplication',
  operatingSystem: 'Any',
  offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
  publisher: { '@type': 'Organization', name: 'PolicyRix' },
};

export default function Page() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-10">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Breadcrumbs crumbs={[{ label: 'Tools', href: '/tools' }, { label: TITLE }]} />
      <div className="mt-6 mb-8 rounded-2xl p-8 text-white"
        style={{ background: 'linear-gradient(135deg, #0A1628 0%, #162444 100%)', border: '1px solid rgba(201,168,76,0.2)' }}>
        <p className="text-gold-400 font-mono text-xs uppercase tracking-widest mb-2">Free Tool</p>
        <h1 className="font-serif font-bold text-3xl md:text-4xl">{TITLE}</h1>
        <p className="text-slate-300 mt-3 max-w-2xl">{DESC}</p>
      </div>
      <DepositInsuranceCalculator />
      <p className="text-xs text-slate-500 mt-4">Estimates are for general education only and are not financial, insurance or tax advice. Calculations run in your browser; nothing you enter is sent to our servers.</p>
      <Explainer />
    </div>
  );
}
