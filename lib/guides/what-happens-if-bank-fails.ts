import { Guide } from './types';

export const guide: Guide = {
  slug: "what-happens-to-your-money-if-your-bank-fails",
  title: "What Happens to Your Money If Your Bank Fails: Timeline, Insured vs Uninsured",
  description: "A step by step guide to what happens to deposits when a US bank fails: how fast insured money is available, what a receivership certificate is, how uninsured balances are repaid, what to do that weekend, and a worked example using the November 2026 United Fidelity failure.",
  category: "Banking",
  readingMinutes: 8,
  published: '2026-12-04',
  updated: '2026-12-04',
  relatedTool: "deposit-insurance-coverage-calculator",
  intro: "On Friday, November 27, 2026, regulators closed United Fidelity Bank of Evansville, Indiana, the largest US bank failure in more than two years. For most customers the visible result was almost nothing: the branches reopened under a new name and their accounts carried on. For anyone with more than the insurance limit, the result was very different. This guide walks through what actually happens when an insured US bank fails, in the order you would experience it, from the first weekend to the final payment on uninsured money. It separates what is certain (insured deposits) from what is not (everything above the limit), and ends with a worked example for a customer with $400,000 in one account, recomputed line by line.",
  sections: [
    {
      heading: "The short version: insured money is safe, the rest is a claim",
      paragraphs: [
        "Deposit insurance has one track record worth knowing. According to the FDIC, no depositor has lost a penny of insured deposits since the agency was created in the 1930s. Insured deposits are backed by the full faith and credit of the US government, not just by the insurance fund.",
        "That promise has a boundary. Insured means up to $250,000 per depositor, per insured bank, per ownership category (our guide on deposit insurance limits explains the categories in detail). Anything above that is an uninsured deposit. Uninsured deposits are not automatically lost, but they are not guaranteed either: they become a claim on the failed bank's assets, and what you get back depends on how much those assets are eventually worth.",
      ],
    },
    {
      heading: "Step 1: the closure, usually on a Friday",
      paragraphs: [
        "Banks are typically closed by their chartering regulator after the close of business on a Friday. For a national or federal savings bank the regulator is the Office of the Comptroller of the Currency, as with United Fidelity; for most state banks it is the state banking department. The regulator names the FDIC as receiver, which means the FDIC takes control of the bank's assets and liabilities.",
        "A weekend closing is deliberate. It gives the FDIC two days to value the loans, find a buyer and move the accounts before most customers have tried to use them. The FDIC's stated aim is to make insurance payments within two business days of a failure, and most of the time customers never need to wait that long because the accounts simply move.",
      ],
    },
    {
      heading: "Step 2: a buyer takes the accounts (the common outcome)",
      paragraphs: [
        "The most common resolution is a purchase and assumption: a healthy bank agrees to take over the failed bank's deposits and some or all of its assets. Customers automatically become customers of the acquiring bank. In the United Fidelity case, First Citizens Bank took over the deposits and said branches would reopen under its name, on Saturday at locations that normally open Saturdays and on Monday at the rest. The FDIC told customers they would keep their funds and their deposit insurance coverage.",
        "During the transition, the FDIC said customers could keep using debit cards, withdraw cash from ATMs and write checks over the weekend. Checks continue to clear, and borrowers should keep making loan payments as usual. In other words, the right response on the first weekend is usually to do nothing unusual.",
        "A buyer does not always take everything. Reporting on the United Fidelity deal said First Citizens agreed to assume about $4.5 billion of the $5.4 billion in deposits the bank held at the end of September, which is about 83% of the total. Deposits a buyer does not take, such as certain deposits placed through brokers, are handled separately, and insured depositors in that group are paid by the FDIC directly.",
      ],
    },
    {
      heading: "Step 3: if there is no buyer, a direct payout",
      paragraphs: [
        "If no bank wants the deposits, the FDIC pays insured depositors directly, usually by check or by moving funds to a new account. In that case interest does not accrue past the date of failure. Accrued interest up to that date counts toward your insured amount, so the insured total is principal plus interest earned so far.",
        "The FDIC has used a temporary bridge bank when it needs more time to find a buyer, as it did in 2023 for Silicon Valley Bank and Signature Bank. A bridge bank keeps the accounts open and working while a sale is arranged.",
      ],
    },
    {
      heading: "Step 4: what happens to uninsured balances",
      paragraphs: [
        "Depositors with money above the limit receive a receivership certificate for the uninsured amount. The certificate is a record of your claim, not a promise of repayment in full. Under federal law the order of payment is fixed: insured depositors first, then uninsured depositors, then general creditors, then shareholders. Shareholders and general creditors often recover little or nothing.",
        "The FDIC can pay an advance dividend to uninsured depositors, usually within about 30 days of the closing, in an amount the FDIC board sets as a percentage of the uninsured balance. Further dividends follow as the receiver sells the failed bank's assets and cash builds up. That process can take months or years, and a final payment comes only when the last assets are sold.",
        "How much comes back depends on the bank. Research on historical failures finds lower asset recovery rates at smaller and less well capitalised banks, and at banks that grew very fast before failing. There is no way to know the recovery rate in advance, which is why we treat uninsured money as being at risk rather than as lost.",
      ],
    },
    {
      heading: "What a failure costs the system, and why it matters to you",
      paragraphs: [
        "The Deposit Insurance Fund, which pays the cost of failures, is financed by premiums that banks pay, not by taxpayers. At the end of 2025 it held $153.9 billion. The FDIC estimates the United Fidelity failure will cost the fund $1.83 billion, which is about 31% of the bank's $5.9 billion in assets and roughly 1.2% of that fund balance by our arithmetic.",
        "The size of that loss tells you something about how the resolution worked. A high loss rate means the bank's loans and other assets were worth far less than its deposits, so a buyer demanded a large discount. It does not mean depositors lost money. Insured deposits are paid from the receivership and the fund, whatever the bank's loans turn out to be worth.",
        "Our own analysis of FDIC data on 4,214 banks at September 30, 2026 shows why the uninsured layer deserves attention: about $8.86 trillion of deposits sit above the limit, against $10.93 trillion that is insured, so 55.3% of deposits are covered. The share is lowest at the largest banks (48.1% insured at banks over $250 billion) and highest at the smallest (73.2% at banks under $1 billion). That is a description of balances, not a prediction of failures.",
      ],
    },
    {
      heading: "Worked example: $400,000 in one account",
      paragraphs: [
        "Priya has a single savings account in her own name at one insured bank with a balance of $400,000, including accrued interest. She has no other accounts there. The bank fails.",
        "Insured amount: the single account limit is $250,000, so $250,000 is insured. This is available within about two business days, or automatically if a buyer takes over the accounts.",
        "Uninsured amount: $400,000 minus $250,000 is $150,000. Priya receives a receivership certificate for $150,000.",
        "What she might recover is uncertain, so we show three illustrative scenarios (they are not forecasts). If the receivership eventually pays 60% of the uninsured amount, she receives $90,000 and ends with $340,000, which is 85.0% of her balance. At 80% she receives $120,000 and ends with $370,000, or 92.5%. At 100% she receives $150,000 and recovers the full $400,000.",
        "The same arithmetic shows why the fix is cheap. If Priya had put $150,000 into a second insured bank, or into a joint account with a partner (where each owner has their own $250,000 limit), the whole $400,000 would have been insured and the scenarios above would not apply.",
      ],
    },
    {
      heading: "A small detail that surprises people: interest",
      paragraphs: [
        "Interest counts toward the limit, so a balance just under $250,000 can drift over it. A $245,000 certificate of deposit paying 4.5% earns about $5,512 over six months, which takes the balance to $250,512, or $512 over the limit. If you hold balances near a limit, check them again after interest is credited or when a CD renews.",
      ],
    },
    {
      heading: "What to do, and what not to do",
      paragraphs: [
        "If your bank is closed, keep calm and follow the FDIC's instructions, which are posted on its website and sent by the acquiring bank. Keep using your existing accounts and cards unless told otherwise, keep paying loans, and do not rush to withdraw everything, since insured money is protected either way.",
        "Before anything happens, do the checks that actually matter. Confirm that your bank is FDIC insured using the FDIC's BankFind tool. List your accounts by ownership category and compare each to the $250,000 limit. If you use a fintech app, find out which bank holds the money, because the app itself is generally not the insured institution. And if a balance is well above the limit, decide whether to spread it across insured institutions or categories, after checking the estate and tax effects with a professional.",
      ],
    },
  ],
  takeaways: [
    "No depositor has lost insured deposits since the FDIC began, and insured money is usually available within about two business days or moves automatically to a buyer.",
    "Most failures end in a purchase and assumption, so customers become customers of another bank with their accounts intact.",
    "Uninsured balances become a claim: you receive a receivership certificate, may get an advance dividend within about 30 days, and are repaid over months or years as assets are sold.",
    "In our $400,000 example, $250,000 is insured and $150,000 is at risk; recovering 60% to 100% of the uninsured part would leave the depositor with $340,000 to $400,000.",
    "The cheapest protection is checking how your accounts are titled and spreading balances above $250,000 before a problem appears.",
  ],
  faqs: [
    { q: "How long does it take to get my money after a bank fails?", a: "The FDIC aims to pay insured deposits within two business days. If a bank takes over the accounts, your money is simply available at the new bank, often by the next business day." },
    { q: "What happens to my uninsured money?", a: "You receive a receivership certificate for the amount above the limit. It may be paid back in part through an advance dividend and later dividends as the failed bank's assets are sold, but there is no guarantee of full repayment." },
    { q: "Do I need to file a claim for my insured deposits?", a: "Usually not. If a buyer assumes the accounts they transfer automatically. If the FDIC pays depositors directly, it uses the bank's records and contacts customers with instructions." },
    { q: "Do I still have to pay my loan if my bank fails?", a: "Yes. The FDIC tells borrowers to keep making payments as usual, normally to the new bank, until they get other instructions." },
    { q: "Are bank failures common?", a: "They are uncommon but not unheard of. A count based on the FDIC's list found six failures in the year to mid-November 2026, and United Fidelity on November 27 was the largest since 2024." },
  ],
};
