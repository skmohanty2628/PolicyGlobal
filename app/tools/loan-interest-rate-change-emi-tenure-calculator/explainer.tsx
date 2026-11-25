export default function Explainer() {
  return (
    <section className="mt-10 space-y-4 text-slate-700 leading-relaxed">
      <h2 className="font-serif font-bold text-2xl mt-10 mb-3" style={{ color: '#0A1628' }}>What the calculator does</h2>
      <p>When the rate on a floating-rate loan changes, your lender has two ways to apply it. It can change your monthly payment (in India, the EMI) so the loan still ends on the same date, or it can keep the payment the same and change the number of months left. The calculator works out both with the standard repayment formula, using the amount you still owe and the years left on the loan, so you can see the cost of each option side by side.</p>
      <h2 className="font-serif font-bold text-2xl mt-10 mb-3" style={{ color: '#0A1628' }}>A worked example</h2>
      <p>With the defaults, ₹50 lakh owed over 20 years at 8.5% costs about ₹43,391 a month. If the rate rises to 8.75%, the EMI rises by about ₹794 to ₹44,186, and the extra interest over the remaining term is about ₹1.9 lakh. If the bank keeps the EMI at ₹43,391 instead, the loan runs about 12 months longer and the extra interest is about ₹5.4 lakh, nearly three times as much.</p>
      <h2 className="font-serif font-bold text-2xl mt-10 mb-3" style={{ color: '#0A1628' }}>When keeping the same payment stops working</h2>
      <p>Each step up in rates adds more months than the one before. In the example, a rise to 9% adds about 27 months, and a rise to 9.5% adds about 69 months. Above roughly 10.4%, the old EMI would no longer even cover the monthly interest, so the loan would never be repaid. Lenders cap the tenure, often by the borrower's age, so after a large rise they will usually raise the EMI anyway.</p>
      <h2 className="font-serif font-bold text-2xl mt-10 mb-3" style={{ color: '#0A1628' }}>What the tool leaves out</h2>
      <p>The figures cover principal and interest only, assume the new rate lasts for the rest of the loan, and ignore fees, insurance and tax benefits. Real loans reset on set dates and may round payments differently, so your lender's figures can differ slightly. The calculator works in any currency and for US adjustable-rate mortgages, UK tracker and variable mortgages and Canadian variable loans, though in those markets the payment change is the usual approach.</p>
      <p>This is an educational estimate, not advice. For the full explanation, read our guide: <a className="underline" href="/guides/higher-emi-or-longer-tenure-when-loan-rates-rise">Rates Went Up: Should You Pay a Higher EMI or Extend Your Loan?</a>.</p>
    </section>
  );
}
