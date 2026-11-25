import { Guide } from './types';

export const guide: Guide = {
  slug: "higher-emi-or-longer-tenure-when-loan-rates-rise",
  title: "Rates Went Up: Should You Pay a Higher EMI or Extend Your Loan?",
  description: "When the rate on a floating-rate home loan rises, you can pay a higher EMI or keep the EMI and extend the tenure. This guide shows the true cost of each, with worked examples and the rules lenders must follow.",
  category: "Loans & Mortgage",
  readingMinutes: 8,
  published: '2026-11-25',
  updated: '2026-11-25',
  relatedTool: "loan-interest-rate-change-emi-tenure-calculator",
  intro: "If you have a floating-rate home loan, a rise in the central bank's policy rate reaches you at the next reset. In India, most new home loans are linked to the RBI repo rate, which rose to 5.50% in October 2026, with economists expecting a further rise in December. Your lender will usually ask, or decide for you, whether to raise your EMI or keep it the same and add months to the loan. The second option feels painless, but it often costs far more. This guide explains the trade-off with real numbers, so you can choose deliberately.",
  sections: [
    {
      heading: "The two ways a rate rise reaches you",
      paragraphs: [
        "Every EMI is part interest and part repayment of the loan itself. When the rate goes up, more of each payment goes to interest, so something has to give.",
        "Option one is to raise the EMI so the loan still ends on the original date. Your monthly outflow rises, but the extra interest is limited to the higher rate over the time left.",
        "Option two is to keep the EMI the same and extend the tenure. Because less of each payment now repays principal, the loan takes longer to clear, and you pay the higher rate on a larger balance for longer.",
      ],
    },
    {
      heading: "Worked example: a ₹50 lakh loan with 20 years left",
      paragraphs: [
        "Take ₹50 lakh outstanding, 20 years remaining, at 8.5%. The EMI is about ₹43,391, and the interest still to pay over the remaining term is about ₹54.1 lakh.",
        "Now the rate rises by 0.25 percentage points to 8.75%. If you raise the EMI, it goes up by about ₹794 to ₹44,186, and the total extra interest over 20 years is about ₹1.9 lakh.",
        "If you keep the EMI at ₹43,391, the loan runs about 12.4 months longer. The extra interest is about ₹5.4 lakh, almost three times as much, because you pay for an additional year and the balance falls more slowly throughout.",
      ],
    },
    {
      heading: "Why extending the tenure gets expensive fast",
      paragraphs: [
        "The months added do not rise in a straight line. In the same example, the extra tenure grows quickly with each step up in rates:",
      ],
      bullets: [
        "8.75%: EMI up about ₹794, or about 12 extra months at the old EMI",
        "9.0%: EMI up about ₹1,595, or about 27 extra months",
        "9.5%: EMI up about ₹3,215, or about 69 extra months",
        "Above about 10.4%: the old EMI no longer covers the monthly interest, so the loan would never be repaid",
      ],
    },
    {
      heading: "The rules lenders must follow in India",
      paragraphs: [
        "After complaints that banks were stretching tenures without telling borrowers, the RBI issued a circular in August 2023 on resetting floating rates on EMI-based personal loans, which include home loans. Lenders must explain at sanction how a change in the benchmark rate could change the EMI, the tenure or both, and must tell you immediately when either changes.",
        "Lenders must make sure that stretching the tenure does not lead to negative amortisation, where payments no longer cover the interest and the balance grows. They must also send quarterly statements showing principal and interest repaid, the EMI, the number of EMIs left and the annual interest rate.",
        "From October 1, 2025, offering a switch to a fixed rate at reset became optional for lenders rather than mandatory, so check your lender's policy and charges.",
      ],
    },
    {
      heading: "How to choose",
      paragraphs: [
        "Raise the EMI if you can afford it. It costs the least in total interest and keeps your debt-free date. A useful test is whether the higher EMI stays below about 40% of your take-home pay, leaving room for an emergency fund.",
        "Extend the tenure if cash flow is genuinely tight, for example after a job change or a new child, but treat it as temporary. Check that the new end date is before your retirement and within the lender's age limit.",
        "A middle path is to accept a longer tenure now and make part-prepayments when you can. Most floating-rate home loans for individuals in India carry no prepayment penalty, and even one extra EMI a year can pull the end date back sharply.",
      ],
    },
    {
      heading: "Beyond India",
      paragraphs: [
        "The same arithmetic applies elsewhere, though the default differs. Most US adjustable-rate mortgages recalculate the payment at each reset, so a $350,000 balance with 25 years left moving from 6.5% to 7.5% would raise principal and interest by about $223 a month. UK tracker and variable mortgages usually change the monthly payment too. Some Canadian variable-rate mortgages keep the payment fixed and let the amortisation lengthen, which is the tenure route described above.",
      ],
    },
  ],
  takeaways: [
    "A rate rise on a floating loan means either a higher EMI or a longer tenure.",
    "On ₹50 lakh over 20 years, a 0.25 point rise costs about ₹1.9 lakh extra through a higher EMI, but about ₹5.4 lakh through a longer tenure.",
    "Each further rate rise adds more months than the one before; at very high rates the old EMI never repays the loan.",
    "RBI rules require lenders to tell you about EMI or tenure changes and to avoid negative amortisation.",
    "If you extend the tenure for cash-flow reasons, plan part-prepayments to bring the end date back.",
  ],
  faqs: [
    { q: "Can my bank extend my loan tenure without asking me?", a: "RBI rules require lenders to explain the possible impact at sanction and to communicate any change in EMI or tenure immediately. If a change was made without proper communication, raise it with your lender's grievance officer and, if unresolved after 30 days, the RBI Ombudsman." },
    { q: "Is it better to prepay or to raise the EMI?", a: "Both reduce interest. Raising the EMI commits you every month, while prepayment gives flexibility. In total interest terms, money paid earlier saves more, so a regular higher EMI and an early lump sum of the same total amount are close." },
    { q: "Does a rate cut work the same way in reverse?", a: "Yes. Many lenders keep the EMI unchanged after a cut and shorten the tenure, which saves interest. You can ask for a lower EMI instead if you need the cash flow." },
    { q: "Should I switch to a fixed rate?", a: "Fixed rates in India are usually higher than floating rates and may be reset after a few years. Compare the fixed rate and switching charges with how far you expect floating rates to rise. Our calculator can show the cost of a given rise." },
  ],
};
