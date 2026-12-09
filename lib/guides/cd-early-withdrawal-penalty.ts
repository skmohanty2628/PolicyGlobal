import { Guide } from './types';

export const guide: Guide = {
  slug: "cd-early-withdrawal-penalty-how-it-works",
  title: "CD Early Withdrawal Penalty: How It Is Calculated and When Breaking a CD Pays",
  description: "How a certificate of deposit early withdrawal penalty works in the US: the federal minimum, typical penalties by term, the formula, a worked example where the penalty exceeds the interest earned, when switching to a higher rate pays off, and how the penalty is treated on your taxes.",
  category: "Banking",
  readingMinutes: 8,
  published: '2026-12-08',
  updated: '2026-12-08',
  relatedTool: "cd-early-withdrawal-penalty-calculator",
  intro: "A certificate of deposit pays a fixed rate in exchange for a promise: you leave the money alone until the term ends. If you break that promise, the bank charges an early withdrawal penalty, and many savers only learn how large it is when they need the cash. The rule of thumb that the penalty only costs you some interest is not always true. On many CDs the penalty can be bigger than the interest you have earned so far, which means the bank takes the difference from your original deposit. This guide explains how the penalty is calculated, what is typical for each term, how to work out whether breaking a CD to chase a higher rate is worth it, and how the penalty is treated at tax time. Every number in the examples is recomputed line by line.",
  sections: [
    {
      heading: "What the penalty is, and what the law says about it",
      paragraphs: [
        "An early withdrawal penalty compensates the bank for the interest it had planned to pay you and the funding it now has to replace. The amount is set by your bank and written in the account terms you accept when you open the CD.",
        "Federal rules set only a floor, not a ceiling. If you withdraw money within the first six days after the deposit, the penalty must be at least seven days of simple interest. After that first week, there is no federal limit on what a bank may charge, so the number in your own agreement is the only one that matters.",
      ],
    },
    {
      heading: "What is typical by term",
      paragraphs: [
        "Penalties are almost always quoted as a number of days or months of interest, and they grow with the length of the CD. As a general guide, one large bank lists these industry norms: for 3 to 6 month CDs, about 30 to 90 days of interest; for a one year CD, 90 to 180 days; for 2 to 3 year CDs, 90 to 365 days; and for 4 to 5 year CDs, 150 to 365 days.",
        "Individual banks differ widely. Some online banks charge around 60 days of interest on a one year CD, while others charge 270 days or more across all terms, and a few charge the greater of a set number of days or all the interest earned. Because of that spread, comparing the penalty is as important as comparing the rate when you choose a CD.",
      ],
    },
    {
      heading: "The formula",
      paragraphs: [
        "If your bank quotes the penalty in days, the penalty is the amount withdrawn, times the annual interest rate, divided by 365, times the number of penalty days. If it is quoted in months, divide the rate by 12 and multiply by the number of months. The penalty applies to the amount you withdraw, and it is based on the rate of your CD, not on what the market pays today.",
        "For a $10,000 CD at 4.0% with a 90 day penalty, that is $10,000 times 0.04 times 90 divided by 365, or $98.63. With a 180 day penalty it is $197.26. Some banks compound the interest in their own calculation, so the exact figure can differ by a few dollars, which is why you should check the account disclosure.",
      ],
    },
    {
      heading: "Worked example: the penalty is bigger than the interest earned",
      paragraphs: [
        "Maya puts $20,000 into a two year CD paying 4.0%. The bank's penalty is 180 days of interest. After four months she needs the money for a new roof and closes the CD.",
        "Interest earned so far: $20,000 times 0.04 times 4 divided by 12 equals $266.67.",
        "Penalty: $20,000 times 0.04 times 180 divided by 365 equals $394.52.",
        "The penalty is $127.85 more than the interest she has earned. Banks typically take the difference from the principal, so she receives $20,000 plus $266.67 minus $394.52, or $19,872.15. She ends up with less than she deposited.",
        "This is the case most savers do not expect. The earlier you break a CD relative to its penalty, the more likely it is that the penalty exceeds the interest. A few months into a CD, even a modest penalty can reach into your principal.",
      ],
    },
    {
      heading: "Should you break a CD to move to a higher rate?",
      paragraphs: [
        "When rates rise it is tempting to cash out a lower paying CD and reopen at a better rate. The test is simple: the extra interest you will earn over the remaining term has to be larger than the penalty.",
        "Take Maya's CD again. She has 20 months left and could reinvest at 5.0%, which is one percentage point more. The extra interest is $20,000 times 0.01 times 20 divided by 12, or $333.33. The penalty is $394.52. Switching would leave her $61.19 worse off, even before the new bank's own conditions.",
        "To break even she would need a rate about 1.18 percentage points higher, since $394.52 divided by $20,000 times 12 over 20 months is 1.184%. As a rule, the shorter the remaining term and the larger the penalty, the bigger the rate gap needs to be. With a few months left, almost no gap is large enough.",
      ],
    },
    {
      heading: "Ways to avoid or reduce the penalty",
      paragraphs: [
        "The cleanest way is not to need the money. A CD ladder spreads your savings across several maturity dates, for example a 3 month, 9 month, 12 month and 24 month CD, so that part of your money is always coming due. Keep an emergency fund in a regular savings account so a surprise bill does not force you to break a CD.",
        "Some banks sell no penalty CDs, which let you withdraw after a short initial period without charge, usually in return for a slightly lower rate. Others allow partial withdrawals, so you pay the penalty only on what you take out. Many banks also waive the penalty on the death or legal incapacity of the owner, and some in other narrow cases, so ask before assuming you are stuck.",
        "Also watch the maturity date. Most CDs renew automatically into a new term, and the bank usually gives you a short grace period after maturity, commonly about a week to ten days, in which you can withdraw or change terms without penalty. Put the date in your calendar and read the notice your bank sends.",
      ],
    },
    {
      heading: "Taxes: the penalty is deductible",
      paragraphs: [
        "Interest on a CD is taxable in the year it is credited, whether or not you withdraw it. If you pay an early withdrawal penalty on a taxable CD, the bank reports the interest and the penalty separately on Form 1099-INT, with interest in Box 1 and the penalty in Box 2. You report all of the interest as income and deduct the full penalty as an adjustment to income on Schedule 1 of Form 1040.",
        "That deduction is available even when you do not itemize, and it applies in full even if the penalty is larger than the interest, as in Maya's case. A CD held inside an IRA is different: its interest is not taxed as it is earned, so there is no deduction for the penalty. Tax rules and form line numbers change from year to year, so check the current instructions or ask a tax professional.",
      ],
    },
    {
      heading: "Is your CD money insured, and what are today's rates?",
      paragraphs: [
        "CDs at FDIC insured banks and NCUA insured credit unions are covered up to the standard $250,000 per depositor, per institution, per ownership category, and accrued interest counts toward that limit. Our guide on deposit insurance explains how to check your own balances, and our guide on what happens if a bank fails covers the process.",
        "For context on rates, a Curinos survey reported by Experian put the national average one year CD rate at 2.66% on November 13, 2026, for a $10,000 deposit, with the best CDs paying over 4%. At 2.66%, $10,000 earns about $266 over a year, so a penalty of 90 days or more can wipe out a large share of a year's interest.",
      ],
    },
    {
      heading: "A quick checklist before you open or break a CD",
      paragraphs: [
        "Before opening: find the penalty in days or months of interest, check whether it is based on the amount withdrawn or on the whole balance, and see whether it can reach your principal. Before breaking: compute the penalty, subtract the interest you have earned so far, and compare it with the extra interest you would earn elsewhere over the remaining term. If the answer is close, the safer choice is usually to wait for maturity.",
      ],
    },
  ],
  takeaways: [
    "Federal law sets only a minimum penalty (seven days of simple interest in the first six days). After that, the penalty is whatever your bank's agreement says.",
    "Typical penalties run from about 30 to 90 days of interest on short CDs up to 150 to 365 days on 4 to 5 year CDs, but some banks charge much more.",
    "The penalty can exceed the interest you have earned, and the bank then takes the difference from your principal: $20,000 at 4.0% broken after four months returns $19,872.15.",
    "Breaking a CD for a higher rate pays only if the extra interest over the remaining term beats the penalty; in our example the gap needed was about 1.18 percentage points.",
    "A penalty on a taxable CD is deductible on Schedule 1 even if you do not itemize, but not on a CD held in an IRA.",
  ],
  faqs: [
    { q: "Can a bank take money from my principal for an early withdrawal?", a: "Yes. If the penalty is larger than the interest you have earned, the bank usually deducts the difference from your original deposit, so you can get back less than you put in. Check the account terms before opening the CD." },
    { q: "What is the minimum early withdrawal penalty?", a: "If you withdraw within the first six days after depositing, federal rules require a penalty of at least seven days of simple interest. After that, banks set their own penalties, and there is no federal maximum." },
    { q: "How do I calculate my CD penalty?", a: "Multiply the amount withdrawn by your CD's annual rate, divide by 365, and multiply by the number of penalty days in your agreement. For a $10,000 CD at 4.0% with a 90 day penalty that is $98.63." },
    { q: "Is the CD early withdrawal penalty tax deductible?", a: "On a taxable CD, yes. You report all the interest as income and deduct the full penalty as an adjustment to income on Schedule 1, even if you take the standard deduction. A CD held in an IRA has no such deduction." },
    { q: "Is a no penalty CD worth it?", a: "It can be if there is a real chance you will need the money. You usually accept a somewhat lower rate in return for the freedom to withdraw after a short initial period, so compare the rate difference with the penalty you would otherwise risk." },
  ],
};
