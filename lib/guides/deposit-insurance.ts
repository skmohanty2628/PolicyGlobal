import { Guide } from './types';

export const guide: Guide = {
  slug: "how-deposit-insurance-works-fdic-ncua-limits",
  title: "How Deposit Insurance Works: FDIC and NCUA Limits, Categories and Trusts",
  description: "How FDIC and NCUA insurance protects bank and credit union deposits, what the $250,000 limit really means, how ownership categories, joint accounts and the $1.25 million trust rule work, what is not covered, and a worked example for a family.",
  category: "Banking",
  readingMinutes: 9,
  published: '2026-12-01',
  updated: '2026-12-02',
  relatedTool: "deposit-insurance-coverage-calculator",
  intro: "Most people know that bank deposits are insured up to $250,000. Fewer know that the limit applies per depositor, per institution and per ownership category, which means a family can have well over $250,000 insured at one bank, or less than they think. This guide explains how US deposit insurance works at banks (the FDIC) and credit unions (the NCUA), how the main ownership categories add up, how the trust account rule changed (for credit unions, from December 1, 2026), what deposit insurance never covers, and what happens to your money if an institution fails. It ends with a worked example for a couple with five accounts at one bank, recomputed line by line.",
  sections: [
    {
      heading: "Who insures what: FDIC for banks, NCUA for credit unions",
      paragraphs: [
        "The Federal Deposit Insurance Corporation (FDIC) insures deposits at FDIC-member banks and savings associations. The National Credit Union Administration (NCUA) insures member shares at federally insured credit unions through the National Credit Union Share Insurance Fund. Both are backed by the full faith and credit of the US government, and from December 1, 2026 their rules for the most common account types, including trust accounts, line up, so the same numbers apply to both.",
        "Coverage is automatic. You do not apply for it or pay for it directly; the institution pays premiums to the insurer. What you do control is how your accounts are titled, and titling is what decides how much of your money is protected.",
        "Before relying on coverage, confirm that the institution is actually insured. The FDIC's BankFind tool and the NCUA's Find a Credit Union tool list insured institutions. Some fintech apps look like banks but are not: your money may sit at a partner bank, and it is only insured if the app's records correctly show what belongs to you. That gap matters, as customers of some fintech apps found in 2024 when the middleware firm Synapse collapsed and access to funds was frozen for months.",
      ],
    },
    {
      heading: "The $250,000 rule, read carefully",
      paragraphs: [
        "The standard maximum is $250,000 per depositor, per insured institution, per ownership category. Each part of that sentence does work.",
        "Per depositor means each person is counted separately. Per institution means accounts at different branches of the same bank are added together, but accounts at two different banks are insured separately. Per ownership category means your single accounts, your share of joint accounts, your retirement accounts and your trust accounts each have their own limit at the same bank.",
        "Interest that has accrued up to the date of failure counts toward the limit, so a $250,000 certificate of deposit with $3,000 of accrued interest is $3,000 over the limit, not fully covered.",
      ],
      bullets: [
        "Single accounts: everything you own alone at one bank, added together, up to $250,000.",
        "Joint accounts: each co-owner's share of all joint accounts at the bank, up to $250,000 per co-owner, so $500,000 for a two-person joint account.",
        "Certain retirement accounts (such as IRAs held in deposits): up to $250,000 per owner, separate from single accounts.",
        "Trust accounts (payable on death, in trust for, living trusts and irrevocable trusts): up to $250,000 per eligible beneficiary, for up to five beneficiaries, so at most $1.25 million per owner per institution.",
        "Business accounts owned by a corporation, partnership or unincorporated association: up to $250,000 per entity, separate from the owners' personal accounts.",
      ],
    },
    {
      heading: "Joint accounts: why the order of names does not matter",
      paragraphs: [
        "A joint account is insured as a joint account only if every co-owner is a person (not a company) and each has equal rights to withdraw. If those conditions hold, the bank treats each owner as owning an equal share, whatever order the names appear in.",
        "The limit then applies to each person's combined share of all joint accounts at that bank. A couple with one $300,000 joint savings account and one $150,000 joint CD at the same bank has $450,000 in joint deposits, or $225,000 per person, which is fully insured. Add a third joint account of $100,000 and each share rises to $275,000, leaving $25,000 per person, $50,000 in total, uninsured.",
      ],
    },
    {
      heading: "Trust accounts and the five-beneficiary cap",
      paragraphs: [
        "Trust accounts used to be the most confusing category, with different rules for revocable and irrevocable trusts. The FDIC merged them into one trust category from April 1, 2024, and the NCUA made the same change for credit unions effective December 1, 2026.",
        "Under the current rule, each owner (the person who set up the trust or named the payable on death beneficiaries) is insured up to $250,000 for each eligible beneficiary, counting up to five beneficiaries. One beneficiary gives $250,000 of coverage, four give $1 million, and five or more give the maximum of $1.25 million per owner at that institution.",
        "The cap is the part that catches people out. Under the old credit union rules, an owner with many beneficiaries could in some cases be insured for more than $1.25 million. From December 1, 2026, an owner with six beneficiaries and $1.6 million in credit union trust accounts has $1.25 million insured and $350,000 uninsured. People affected are usually those with large estates who used payable on death designations as a simple estate plan.",
        "Eligible beneficiaries are people, charities and other nonprofits. Naming the same beneficiary on several accounts does not multiply the coverage: the per-beneficiary amount applies across all of an owner's trust accounts at the institution.",
      ],
    },
    {
      heading: "What deposit insurance never covers",
      paragraphs: [
        "Deposit insurance covers deposits: checking, savings, money market deposit accounts and certificates of deposit (share certificates at credit unions). It does not cover investment products, even when they are sold inside a bank branch or app.",
      ],
      bullets: [
        "Stocks, bonds, mutual funds and exchange traded funds.",
        "Crypto assets, including stablecoins.",
        "Annuities and life insurance policies.",
        "US Treasury bills, bonds and notes (these are backed by the government directly, not by deposit insurance).",
        "Contents of safe deposit boxes.",
        "Losses from theft or fraud in your own account, which are handled under other rules, not by deposit insurance.",
      ],
    },
    {
      heading: "What happens when a bank or credit union fails",
      paragraphs: [
        "When an insured institution fails, the regulator usually arranges for a healthy institution to take over the deposits, often over a weekend, so customers simply become customers of the new bank. Where no buyer is found, the insurer pays insured depositors directly, usually within a few business days.",
        "Uninsured amounts are not necessarily lost. Depositors with money over the limit receive a claim on the failed institution's assets and may recover some or all of it over months or years as those assets are sold, but there is no guarantee and no fixed timetable.",
        "If two banks where you hold accounts merge, your deposits at the acquired bank stay separately insured for at least six months after the merger, and CDs from the acquired bank stay separately insured until they mature. That grace period gives you time to move money if the combined balance would exceed the limit.",
      ],
    },
    {
      heading: "Worked example: a couple with five accounts at one bank",
      paragraphs: [
        "Maria and Tom bank at a single FDIC-insured bank. Maria has a savings account in her own name with $180,000. Together they have a joint account with $420,000. Maria has a payable on death account naming their three children, with $900,000. Maria also has an IRA invested in bank CDs worth $300,000. Tom has his own savings account with $260,000. Their total deposits are $2,060,000.",
        "Maria's single account: $180,000 is under the $250,000 limit, so all $180,000 is insured.",
        "Joint account: $420,000 split equally gives each of them $210,000, under the $250,000 per co-owner limit, so all $420,000 is insured.",
        "Maria's payable on death account: three beneficiaries times $250,000 gives $750,000 of coverage, so $750,000 is insured and $150,000 is not.",
        "Maria's IRA: the retirement category limit is $250,000, so $250,000 is insured and $50,000 is not.",
        "Tom's single account: $250,000 is insured and $10,000 is not.",
        "Adding it up, $1,850,000 of the couple's $2,060,000 is insured and $210,000 is not. Two simple fixes would close most of the gap: moving $150,000 of the trust money and $50,000 of the IRA to a second insured bank, and moving $10,000 of Tom's savings into the joint account, where each owner's share would still be $215,000, under the limit.",
      ],
    },
    {
      heading: "How to check your own coverage",
      paragraphs: [
        "List every deposit account you hold at each institution, noting who owns it, how it is titled and who the named beneficiaries are. Group the accounts by institution, then by ownership category, and apply the limits above.",
        "The FDIC's Electronic Deposit Insurance Estimator (EDIE) and the NCUA's Share Insurance Estimator do this calculation for you. If anything is close to a limit, remember that interest will push it over in time. Spreading money across institutions, adding joint ownership or naming additional beneficiaries can all raise coverage, but titling changes have estate and tax consequences, so check with a professional before restructuring large sums. Our deposit insurance coverage calculator, linked on this page, applies these rules category by category for one or two people at a single institution, and its defaults reproduce the Maria and Tom example above.",
      ],
    },
  ],
  takeaways: [
    "The $250,000 limit applies per depositor, per insured institution and per ownership category, not per account.",
    "A two-person joint account is insured up to $500,000; trust accounts are insured up to $250,000 per beneficiary, capped at $1.25 million per owner per institution.",
    "Credit union trust accounts moved to the same capped rule as banks on December 1, 2026.",
    "Investments such as stocks, funds, crypto and annuities are never covered by deposit insurance, even if bought through a bank.",
    "In our worked example, a couple with $2.06 million at one bank had $210,000 uninsured, mostly fixable by using a second bank.",
  ],
  faqs: [
    { q: "Is the $250,000 limit per account?", a: "No. It is per depositor, per insured institution, per ownership category. Two single accounts in your name at the same bank share one $250,000 limit." },
    { q: "Are credit unions as safe as banks?", a: "Deposits at federally insured credit unions are protected by the NCUA's Share Insurance Fund, which is backed by the full faith and credit of the US government, with the same $250,000 standard limit as the FDIC." },
    { q: "What changed for credit union trust accounts on December 1, 2026?", a: "The NCUA combined revocable and irrevocable trust accounts into one category, insured at $250,000 per eligible beneficiary for up to five beneficiaries, so at most $1.25 million per owner per credit union. This matches the FDIC rule in place since April 2024." },
    { q: "Does deposit insurance cover money in a fintech app?", a: "Only if the money is held at an insured bank or credit union and the records show which funds belong to you. The app itself is usually not insured, so check its disclosures for the partner bank's name." },
    { q: "How fast do I get my money if a bank fails?", a: "Usually within a few business days, and often the next business day, because most failed banks are taken over by another bank. Amounts over the limit become a claim on the failed bank's assets and may take much longer to recover, if they are recovered at all." },
  ],
};
