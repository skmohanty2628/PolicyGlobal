import { Guide } from './types';

export const guide: Guide = {
  slug: "cd-vs-high-yield-savings-account-which-pays-more",
  title: "CD vs High-Yield Savings Account: Which Pays More After Taxes, Penalties and Rate Changes",
  description: "A US guide to choosing between a certificate of deposit and a high-yield savings account: a worked $20,000 example over 1 and 5 years, what happens if rates rise or fall, taxes, inflation, early withdrawal penalties and a simple decision rule.",
  category: "Banking",
  readingMinutes: 9,
  published: '2026-12-11',
  updated: '2026-12-11',
  relatedTool: "compound-interest-calculator",
  intro: "A certificate of deposit and a high-yield savings account both pay interest on money that is insured up to $250,000 per depositor, per bank, per ownership category. The difference is what you give up. A CD locks in a fixed rate if you leave the money alone until the term ends. A savings account lets you take the money out whenever you like, but its rate can change at any time. That makes the choice a bet on where rates go and a question of when you will need the cash. This week the Federal Reserve raised its target range to 4.00% to 4.25%, which makes the question sharper than it has been in two years. Below is a worked $20,000 example, the effect of taxes and inflation, and a plain decision rule.",
  sections: [
    {
      heading: "How the two products differ",
      paragraphs: [
        "A CD pays a fixed annual percentage yield (APY) for a set term, anywhere from a few months to five years. If you withdraw early, the bank charges a penalty, usually a number of days or months of interest. Our guide on the CD early withdrawal penalty shows how that is calculated and when it can reach into your principal.",
        "A high-yield savings account pays a variable APY. The bank can raise or lower it whenever it wants, usually following moves in the Federal Reserve's policy rate and its own need for deposits. There is no term and no penalty for withdrawing, although some accounts limit the number of transfers or require a minimum balance to earn the top rate. Both are covered by FDIC insurance at a bank or NCUA insurance at a credit union, so safety is the same as long as you stay under the limits.",
        "The headline rate on both can be many times higher than what most banks pay. Bankrate's survey put the national average savings account yield at 0.57% APY at the end of November 2026, while the best online savings accounts were paying around 4%, with the top rate at 4.40%. So the bigger decision for most people is whether the money is sitting at a bank paying almost nothing. Choosing between a CD and a high-yield account comes second.",
      ],
    },
    {
      heading: "Where rates stand today",
      paragraphs: [
        "On December 9, 2026 the Federal Open Market Committee voted 12 to 0 to raise the federal funds target range by a quarter point to 4.00% to 4.25%, its second increase in three meetings. Its median projection shows two more quarter point increases in 2027, ending next year at 4.6%. PCE inflation was 3.8% over the 12 months through October.",
        "Rates offered to savers have followed. Recent listings show top savings accounts near 4.40% APY, the best one year CDs around 4.65% (NerdWallet, December 7, 2026), and five year CDs up to 5.00%. Rates change daily and vary by bank, so treat these as a snapshot of the best available, not what every bank pays.",
        "These are the highest published rates. Most large banks pay much less, so shopping around matters more than the choice of product.",
      ],
    },
    {
      heading: "Worked example: $20,000 for one year",
      paragraphs: [
        "Ava has $20,000 she will not need for a year. A one year CD pays 4.65% APY. A high-yield savings account pays 4.40% APY today, and its rate may move.",
        "CD: $20,000 times 0.0465 equals $930.00 of interest, guaranteed if she holds to maturity.",
        "Savings, rate unchanged at 4.40%: $20,000 times 0.044 equals $880.00. The CD wins by $50.",
        "Savings, rate rises to 4.90% after six months: about $929.94, essentially a tie with the CD. The savings account needs to pay about 4.90% for the second half of the year just to match the CD.",
        "Savings, rate falls to 3.90% after six months: about $829.94, which leaves her $100.06 behind the CD.",
        "So the CD wins unless rates rise by about half a point within six months, and the more rates fall the bigger its advantage grows. If rates rise sharply, the savings account catches up and eventually passes it. The CD's edge is certainty, not a bigger number in every scenario.",
      ],
    },
    {
      heading: "Worked example: $20,000 for five years",
      paragraphs: [
        "Over longer periods the rate path matters more. Suppose a five year CD pays 5.00% APY compounded, which is the top rate listed by several online banks. $20,000 grows by $5,525.63 to $25,525.63.",
        "A savings account that pays 4.40% the whole time earns $4,804.61, which is $721.02 less. To match the CD, the savings account needs to average 5.00% over the five years. At an average of 4.60% it earns $5,043.12, leaving it $482.51 behind. At 5.20% it would earn $5,769.66 and win by $244.03.",
        "Now add the Federal Reserve's projected path. Say the savings rate follows it up and back down: 4.4%, 4.8%, 5.0%, 4.8%, 4.4% across the five years. The average is about 4.68% and the interest is $5,138.70, which is $386.93 below the CD. Even with two more rate hikes assumed, the CD still comes out ahead in this path, because the CD locked in the high rate for the whole term. The savings account wins only if rates keep climbing well above the CD rate and stay there.",
        "The risk on the other side is that you need the money early. A five year CD broken after two years can cost six months of interest or more, and the savings account would have had no penalty at all.",
      ],
    },
    {
      heading: "Taxes and inflation",
      paragraphs: [
        "Interest from both is taxed as ordinary income in the year it is credited, whether or not you withdraw it, and reported on Form 1099-INT. At a 24% federal bracket, the one year CD's $930.00 becomes $706.80 after federal tax and the savings account's $880.00 becomes $668.80. State income tax comes on top in most states. Interest held inside an IRA is not taxed as it is earned.",
        "Inflation is the other test. If PCE inflation is running at 3.8%, a 4.65% CD has a real return of about 0.85 percentage points before tax, and a 4.40% savings account about 0.60. After a 24% tax rate, the CD's after tax yield is about 3.53% and the savings account's is 3.34%, both below 3.8%. The two products still do their job, which is to keep cash safe and available, but at these rates neither grows your buying power after tax for a saver in the 24% bracket. Personal inflation differs from the national figure, so check your own situation.",
      ],
    },
    {
      heading: "What happens if you break the CD",
      paragraphs: [
        "Take Ava's one year CD at 4.65% with a 90 day penalty. The penalty is $20,000 times 0.0465 times 90 divided by 365, or $229.32, using the APY as a simple annual rate for illustration. If she breaks it after three months she has earned $232.50, so after the penalty she keeps only $3.18 of interest. After six months she keeps $235.68. If the penalty were 180 days, breaking it after three months would cost her about $226 of her own principal.",
        "This is the real price of the CD's higher rate. You are paid more for promising not to touch the money, and if the promise is broken, most of the extra yield goes to the penalty. Use our CD early withdrawal penalty calculator to check your own numbers.",
      ],
    },
    {
      heading: "A simple decision rule",
      paragraphs: [
        "Match the product to when you will need the money. Cash you might need in the next few months, such as an emergency fund or a tax bill, belongs in a savings account, because the flexibility is worth more than a fraction of a percentage point. Money for a goal on a known date, such as a down payment 18 months away, fits a CD that matures just before that date. Money you will not touch for years can go in a longer CD if you want to lock in today's rate before further increases, or a savings account if you expect rates to keep climbing.",
        "You do not have to choose one. A CD ladder splits savings across several maturities, for example 6, 12, 18 and 24 months, so some money comes due every few months and can be reinvested at whatever rates are then. A no penalty CD, which pays a bit less than a regular CD, can also work as a middle option. When rates are rising, shorter CDs and ladders limit how long you stay locked in at a rate that may soon look low.",
      ],
    },
    {
      heading: "A checklist before you decide",
      paragraphs: [
        "Compare the APY, not the interest rate, and note whether the savings rate is a promotional one that drops after a few months. Check minimum deposits, the penalty terms, and whether a CD renews automatically at maturity. Confirm the bank is FDIC insured or the credit union NCUA insured and that your total at that institution stays within the limits explained in our deposit insurance guide. Finally, write down the date you will need the money. That date usually decides the answer.",
        "This guide is educational and not financial advice. Rates quoted here were published in late November and early December 2026 and will have changed by the time you read it.",
      ],
    },
  ],
  takeaways: [
    "A CD fixes your rate and punishes early withdrawal. A high-yield savings account pays a variable rate and lets you withdraw any time. Both are insured up to the same limits.",
    "In our one year example, a 4.65% CD beats a 4.40% savings account by $50 on $20,000, and savings only catches up if its rate rises to about 4.90% within six months.",
    "Over five years, a 5.00% CD beats a savings account that averages 4.60% by $482.51 on $20,000. The savings account needs to average 5.00% to match.",
    "The Federal Reserve raised rates to 4.00% to 4.25% on December 9, 2026 and projects two more hikes in 2027, so shorter CDs and ladders keep more options open than a long lock.",
    "Interest from both is taxable, and at 3.8% inflation neither beats prices after tax for a saver in the 24% bracket. Keep the money where it is safe and available.",
    "The date you need the money should decide the product. Emergency cash goes in savings, and money with a known date can go in a CD that matures just before it.",
  ],
  faqs: [
    {
      q: "Is a CD better than a high-yield savings account?",
      a: "Neither is better in every case. A CD usually pays slightly more when rates are flat or falling and guarantees the rate. A savings account is better for money you may need soon and can overtake a CD if rates keep rising.",
    },
    {
      q: "What happens to my savings account rate when the Fed raises rates?",
      a: "Banks usually raise savings rates after a Federal Reserve increase, but they decide how much and how fast. Online banks often respond faster than large branch banks, and some barely change their rates.",
    },
    {
      q: "Should I lock in a CD now if rates are still rising?",
      a: "If you want certainty, a CD protects you if rates fall later. If you expect rates to keep rising, a short CD or a ladder lets you reinvest at higher rates without a long lock. The Fed's own projection shows two more increases in 2027, but projections can change.",
    },
    {
      q: "Is interest from a CD taxed differently from savings interest?",
      a: "No. Both are ordinary income, taxed in the year interest is credited, and both are reported on Form 1099-INT. A CD early withdrawal penalty is also deductible, as our penalty guide explains.",
    },
    {
      q: "Are CDs and savings accounts equally safe?",
      a: "Yes, if both are at an FDIC insured bank or NCUA insured credit union. Coverage is $250,000 per depositor, per institution, per ownership category, and accrued interest counts toward that limit.",
    },
    {
      q: "What is a no penalty CD?",
      a: "It is a CD that lets you withdraw your full balance after a short initial period, often the first week, without a penalty. The rate is usually a little lower than a regular CD of the same term.",
    },
  ],
};
