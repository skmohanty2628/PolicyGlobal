import { Guide } from './types';
import { guide as g1 } from './health-insurance-costs';
import { guide as g2 } from './term-vs-whole-life';
import { guide as g3 } from './rates-to-mortgages';
import { guide as g4 } from './auto-premiums';
import { guide as g5 } from './claims';
import { guide as g6 } from './combined-ratio';
import { guide as g7 } from './reinsurance';
import { guide as g8 } from './life-insurer-metrics';
import { guide as g9 } from './compare-health-plans';
import { guide as g10 } from './compound-interest';
import { guide as g11 } from './house-affordability';
import { guide as g12 } from './fixed-vs-adjustable';
import { guide as g13 } from './home-insurance-amount';
import { guide as g14 } from './apr-vs-interest-rate';
import { guide as g15 } from './percentage-deductibles';
import { guide as g16 } from './refinance-break-even';
import { guide as g17 } from './real-return';
import { guide as g18 } from './insurance-complaints';
import { guide as g19 } from './emi-or-tenure';
import { guide as g20 } from './flood-insurance';
import { guide as g21 } from './deposit-insurance';
import { guide as g22 } from './what-happens-if-bank-fails';
import { guide as g23 } from './cd-early-withdrawal-penalty';
import { guide as g24 } from './cd-vs-high-yield-savings';

export type { Guide };
export const GUIDES: Guide[] = [g24, g23, g22, g21, g20, g19, g18, g17, g16, g15, g14, g9, g10, g11, g12, g13, g1, g2, g3, g4, g5, g6, g7, g8];

export const getGuide = (slug: string) => GUIDES.find((g) => g.slug === slug) ?? null;
export const guideWords = (g: Guide) =>
  [g.intro, ...g.sections.flatMap((s) => [...s.paragraphs, ...(s.bullets ?? [])]), ...g.takeaways, ...g.faqs.flatMap((f) => [f.q, f.a])]
    .join(' ').split(/\s+/).length;
