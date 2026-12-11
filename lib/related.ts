import { GUIDES } from './guides';
import { TOOLS } from './tools';

// Which guides and tools help a reader of each news category.
const MAP: Record<string, { guides: string[]; tools: string[] }> = {
  'Insurance': { guides: ['flood-insurance-explained-nfip-private-waiting-period-limits', 'how-to-complain-about-an-insurance-company-ombudsman', 'percentage-deductible-home-insurance-wind-hail-hurricane', 'what-is-a-combined-ratio-insurance', 'how-much-home-insurance-do-you-need-replacement-cost'], tools: ['deductible-break-even-calculator'] },
  'Auto Insurance': { guides: ['what-is-a-combined-ratio-insurance'], tools: ['deductible-break-even-calculator'] },
  'Healthcare Insurance': { guides: ['how-to-compare-health-insurance-plans-by-total-cost'], tools: ['health-plan-cost-comparison-calculator'] },
  'Life Insurance': { guides: [], tools: ['life-insurance-needs-calculator'] },
  'Loans & Mortgage': { guides: ['higher-emi-or-longer-tenure-when-loan-rates-rise', 'when-to-refinance-mortgage-break-even', 'apr-vs-interest-rate-difference', 'how-much-house-can-you-afford-debt-to-income', 'fixed-vs-adjustable-rate-mortgage'], tools: ['loan-interest-rate-change-emi-tenure-calculator', 'mortgage-refinance-break-even-calculator', 'mortgage-affordability-calculator', 'loan-emi-calculator'] },
  'Banking': { guides: ['cd-vs-high-yield-savings-account-which-pays-more', 'cd-early-withdrawal-penalty-how-it-works', 'what-happens-to-your-money-if-your-bank-fails', 'how-deposit-insurance-works-fdic-ncua-limits', 'apr-vs-interest-rate-difference', 'fixed-vs-adjustable-rate-mortgage', 'how-compound-interest-works'], tools: ['cd-early-withdrawal-penalty-calculator', 'deposit-insurance-coverage-calculator', 'loan-emi-calculator'] },
  'Economy': { guides: ['how-compound-interest-works', 'fixed-vs-adjustable-rate-mortgage'], tools: ['compound-interest-calculator'] },
  'Personal Finance': { guides: ['real-return-on-savings-inflation-explained', 'how-deposit-insurance-works-fdic-ncua-limits', 'how-compound-interest-works'], tools: ['compound-interest-calculator'] },
  'Markets': { guides: ['how-compound-interest-works'], tools: ['compound-interest-calculator'] },
};

export function relatedLearning(category: string) {
  const m = MAP[category] ?? { guides: ['how-compound-interest-works'], tools: ['compound-interest-calculator'] };
  const byCat = GUIDES.filter((g) => g.category === category).map((g) => g.slug);
  const guideSlugs = Array.from(new Set([...m.guides, ...byCat])).slice(0, 3);
  return {
    guides: guideSlugs.map((s) => GUIDES.find((g) => g.slug === s)).filter(Boolean) as typeof GUIDES,
    tools: m.tools.map((s) => TOOLS.find((t) => t.slug === s)).filter(Boolean) as typeof TOOLS,
  };
}
