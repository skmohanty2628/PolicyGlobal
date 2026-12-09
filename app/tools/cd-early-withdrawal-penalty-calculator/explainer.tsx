export default function Explainer() {
  return (
    <section className="mt-10 space-y-4 text-slate-700 leading-relaxed">
      <h2 className="font-serif font-bold text-2xl mt-10 mb-3" style={{ color: '#0A1628' }}>What the calculator does</h2>
      <p>Most banks charge for breaking a certificate of deposit early by taking a set number of days of interest, often 90 days on terms up to a year and 180 days or more on longer ones. The calculator turns that rule into dollars: the penalty is your deposit times the rate times the penalty days divided by 365. It then compares the penalty with the interest you have earned so far to show what you would actually receive.</p>
      <h2 className="font-serif font-bold text-2xl mt-10 mb-3" style={{ color: '#0A1628' }}>When the penalty exceeds your interest</h2>
      <p>If you have held the CD for less time than the penalty covers, the bank takes the difference from your principal. Under federal rules the only minimum is seven days of simple interest if you withdraw in the first six days; beyond that the penalty is whatever your account agreement says, and there is no federal maximum.</p>
      <h2 className="font-serif font-bold text-2xl mt-10 mb-3" style={{ color: '#0A1628' }}>The default example</h2>
      <p>The defaults match the worked example in our guide: $20,000 at 4.0% in a 24 month CD, broken after 4 months with a 180 day penalty. You have earned $266.67, the penalty is $394.52, so $127.85 comes out of your principal and you receive $19,872.15. Switching to a 5.0% CD with 20 months left would earn an extra $333.33, which is $61.19 short of the penalty, so you would be worse off. The rate gap needed to break even is about 1.18 points. A second example: $10,000 at 4.0% has a penalty of $98.63 for 90 days and $197.26 for 180 days.</p>
      <h2 className="font-serif font-bold text-2xl mt-10 mb-3" style={{ color: '#0A1628' }}>What the tool leaves out</h2>
      <p>It uses simple interest and ignores compounding, so results can differ by a few dollars from your bank's statement. It does not model penalties based on a flat dollar amount or on the remaining term, any waiver for death, disability or retirement account distributions, or tax effects. The penalty is generally reported on your 1099-INT and can be deducted on your federal return, except for IRA CDs. Always confirm the exact figure with your bank before withdrawing.</p>
      <p>This is an educational estimate, not advice. For the full explanation, read our guide: <a className="underline" href="/guides/cd-early-withdrawal-penalty-how-it-works">CD Early Withdrawal Penalty: How It Is Calculated and When Breaking a CD Pays</a>.</p>
    </section>
  );
}
