'use client';
import { useState } from 'react';
import { Card, NumField, Result, money } from './ui';

const LIMIT = 250000;
const MAX_BEN = 5;

// Coverage at ONE insured bank or credit union, using the FDIC rules (and NCUA rules from Dec 1, 2026).
export function coverage(i: {
  youSingle: number; partnerSingle: number; joint: number; jointOwners: number;
  youTrust: number; youBen: number; partnerTrust: number; partnerBen: number;
  youRet: number; partnerRet: number; business: number;
}) {
  // A trust account with no eligible beneficiaries is insured as the owner's single account.
  const youSingleAll = i.youSingle + (i.youBen > 0 ? 0 : i.youTrust);
  const partnerSingleAll = i.partnerSingle + (i.partnerBen > 0 ? 0 : i.partnerTrust);
  const owners = Math.max(1, Math.round(i.jointOwners));
  const jointCap = owners >= 2 ? owners * LIMIT : LIMIT;
  const trustCap = (b: number) => Math.min(Math.round(b), MAX_BEN) * LIMIT;
  const rows = [
    { label: 'Your single accounts', bal: youSingleAll, cap: LIMIT },
    { label: "Partner's single accounts", bal: partnerSingleAll, cap: LIMIT },
    { label: `Joint accounts (${owners} owner${owners > 1 ? 's' : ''})`, bal: i.joint, cap: jointCap },
    { label: `Your trust / POD accounts (${Math.round(i.youBen)} beneficiaries)`, bal: i.youBen > 0 ? i.youTrust : 0, cap: trustCap(i.youBen) },
    { label: `Partner's trust / POD accounts (${Math.round(i.partnerBen)} beneficiaries)`, bal: i.partnerBen > 0 ? i.partnerTrust : 0, cap: trustCap(i.partnerBen) },
    { label: 'Your retirement accounts (IRA deposits)', bal: i.youRet, cap: LIMIT },
    { label: "Partner's retirement accounts (IRA deposits)", bal: i.partnerRet, cap: LIMIT },
    { label: 'Business account (corporation or LLC)', bal: i.business, cap: LIMIT },
  ].map((r) => ({ ...r, insured: Math.min(r.bal, r.cap), uninsured: Math.max(0, r.bal - r.cap) }));
  const total = rows.reduce((s, r) => s + r.bal, 0);
  const insured = rows.reduce((s, r) => s + r.insured, 0);
  return { rows, total, insured, uninsured: total - insured };
}

export default function DepositInsuranceCalculator() {
  const [youSingle, setYouSingle] = useState(180000);
  const [partnerSingle, setPartnerSingle] = useState(260000);
  const [joint, setJoint] = useState(420000);
  const [jointOwners, setJointOwners] = useState(2);
  const [youTrust, setYouTrust] = useState(900000);
  const [youBen, setYouBen] = useState(3);
  const [partnerTrust, setPartnerTrust] = useState(0);
  const [partnerBen, setPartnerBen] = useState(0);
  const [youRet, setYouRet] = useState(300000);
  const [partnerRet, setPartnerRet] = useState(0);
  const [business, setBusiness] = useState(0);

  const c = coverage({ youSingle, partnerSingle, joint, jointOwners, youTrust, youBen, partnerTrust, partnerBen, youRet, partnerRet, business });
  const pct = c.total > 0 ? (c.insured / c.total) * 100 : 100;

  return (
    <div className="space-y-6">
      <Card>
        <p className="text-sm text-slate-600 mb-4">Enter balances at <strong>one</strong> bank or credit union, including interest earned. Accounts at different institutions are insured separately, so run the calculator once per institution.</p>
        <div className="grid grid-cols-2 gap-4">
          <NumField label="Your single accounts" value={youSingle} onChange={setYouSingle} step={1000} suffix="$" hint="Checking, savings, CDs in your name only" />
          <NumField label="Partner's single accounts" value={partnerSingle} onChange={setPartnerSingle} step={1000} suffix="$" />
          <NumField label="Joint accounts (total)" value={joint} onChange={setJoint} step={1000} suffix="$" />
          <NumField label="Number of joint owners" value={jointOwners} onChange={setJointOwners} step={1} hint="All must be people with equal withdrawal rights" />
          <NumField label="Your trust / payable on death accounts" value={youTrust} onChange={setYouTrust} step={1000} suffix="$" />
          <NumField label="Beneficiaries you named" value={youBen} onChange={setYouBen} step={1} hint="Only 5 count; 0 means insured as a single account" />
          <NumField label="Partner's trust / payable on death accounts" value={partnerTrust} onChange={setPartnerTrust} step={1000} suffix="$" />
          <NumField label="Beneficiaries partner named" value={partnerBen} onChange={setPartnerBen} step={1} />
          <NumField label="Your IRA held in deposits" value={youRet} onChange={setYouRet} step={1000} suffix="$" />
          <NumField label="Partner's IRA held in deposits" value={partnerRet} onChange={setPartnerRet} step={1000} suffix="$" />
          <NumField label="Business account" value={business} onChange={setBusiness} step={1000} suffix="$" hint="Owned by a corporation, partnership or LLC" />
        </div>
      </Card>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="sm:col-span-3"><Result big label="Uninsured at this institution" value={money(c.uninsured)} /></div>
        <Result label="Total deposits" value={money(c.total)} />
        <Result label="Insured" value={money(c.insured)} />
        <Result label="Share insured" value={`${pct.toFixed(1)}%`} />
      </div>
      <Card>
        <p className="font-serif font-bold mb-3" style={{ color: '#0A1628' }}>Coverage by ownership category</p>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-left text-xs text-slate-500 border-b border-gray-200">
                <th className="py-2 pr-4 font-semibold">Category</th>
                <th className="py-2 pr-4 font-semibold">Balance</th>
                <th className="py-2 pr-4 font-semibold">Limit</th>
                <th className="py-2 font-semibold">Uninsured</th>
              </tr>
            </thead>
            <tbody>
              {c.rows.filter((r) => r.bal > 0).map((r) => (
                <tr key={r.label} className="border-b border-gray-100">
                  <td className="py-2 pr-4">{r.label}</td>
                  <td className="py-2 pr-4">{money(r.bal)}</td>
                  <td className="py-2 pr-4">{money(r.cap)}</td>
                  <td className={`py-2 ${r.uninsured > 0 ? 'text-red-700 font-semibold' : ''}`}>{money(r.uninsured)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-xs text-slate-500 mt-3">{c.uninsured > 0 ? `Moving ${money(c.uninsured)} to a second insured institution, or retitling accounts, could bring everything under the limits. Check estate and tax effects before retitling large sums.` : 'All of these deposits fall within the limits at this institution.'}</p>
      </Card>
    </div>
  );
}
