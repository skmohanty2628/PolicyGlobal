'use client';
import { useState } from 'react';
import { Card, NumField, Result, money } from './ui';

const pmt = (L: number, r: number, n: number) => { const m = r / 1200; return m === 0 ? L / n : (L * m) / (1 - Math.pow(1 + m, -n)); };
// Months needed to repay L at rate r with payment E (Infinity if E does not cover interest)
const months = (L: number, r: number, E: number) => {
  const m = r / 1200;
  if (m === 0) return L / E;
  if (E <= L * m) return Infinity;
  return -Math.log(1 - (L * m) / E) / Math.log(1 + m);
};

const CURRENCIES = ['INR', 'USD', 'GBP', 'CAD', 'AUD', 'AED', 'SGD', 'EUR', 'JPY'];

export default function RateChangeCalculator() {
  const [balance, setBalance] = useState(5000000);
  const [years, setYears] = useState(20);
  const [oldRate, setOldRate] = useState(8.5);
  const [newRate, setNewRate] = useState(8.75);
  const [cur, setCur] = useState('INR');

  const n = Math.max(1, Math.round(years * 12));
  const e0 = pmt(balance, oldRate, n);
  const e1 = pmt(balance, newRate, n);
  const t1 = months(balance, newRate, e0);
  const intNow = e0 * n - balance;
  const intEmi = e1 * n - balance;
  const intTenure = isFinite(t1) ? e0 * t1 - balance : Infinity;
  const fmt = (v: number) => money(v, cur);
  const extraMonths = t1 - n;

  const steps = [0.25, 0.5, 1, 2].map((d) => {
    const r = oldRate + d;
    const e = pmt(balance, r, n);
    const t = months(balance, r, e0);
    return { d, r, e, extra: e - e0, t, emiInt: e * n - e0 * n, tenInt: isFinite(t) ? e0 * t - e0 * n : Infinity };
  });

  return (
    <div className="space-y-6">
      <Card>
        <div className="grid grid-cols-2 gap-4">
          <NumField label="Loan amount still owed" value={balance} onChange={setBalance} step={10000} />
          <NumField label="Years left on the loan" value={years} onChange={setYears} step={1} suffix="yrs" />
          <NumField label="Current interest rate" value={oldRate} onChange={setOldRate} step={0.05} suffix="%" />
          <NumField label="New interest rate" value={newRate} onChange={setNewRate} step={0.05} suffix="%" hint="Your rate after the change. For a cut, enter a lower rate" />
          <label className="block">
            <span className="block text-xs font-semibold text-slate-600 mb-1">Currency</span>
            <select value={cur} onChange={(e) => setCur(e.target.value)}
              className="w-full px-3 py-2.5 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-gold-400">
              {CURRENCIES.map((c) => <option key={c} value={c}>{c}</option>)}
            </select>
          </label>
        </div>
      </Card>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="sm:col-span-3"><Result big label={e1 >= e0 ? 'Monthly payment goes up by' : 'Monthly payment goes down by'} value={fmt(Math.abs(e1 - e0))} /></div>
        <Result label="Payment now" value={fmt(e0)} />
        <Result label="Payment at new rate" value={fmt(e1)} />
        <Result label={extraMonths >= 0 ? 'Or keep payment: extra months' : 'Or keep payment: months saved'}
          value={isFinite(t1) ? `${Math.abs(extraMonths).toFixed(1)} months` : 'Never repaid'} />
      </div>

      <Card>
        <p className="font-serif font-bold mb-3" style={{ color: '#0A1628' }}>Total interest left to pay</p>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <tbody>
              <tr className="border-b border-gray-100"><td className="py-2 pr-4">At the current rate</td><td className="py-2">{fmt(intNow)}</td></tr>
              <tr className="border-b border-gray-100"><td className="py-2 pr-4">New rate, higher payment, same end date</td><td className="py-2">{fmt(intEmi)} <span className="text-slate-500">({intEmi >= intNow ? '+' : ''}{fmt(intEmi - intNow)})</span></td></tr>
              <tr className="border-b border-gray-100"><td className="py-2 pr-4">New rate, same payment, longer loan</td><td className="py-2">{isFinite(intTenure) ? <>{fmt(intTenure)} <span className="text-slate-500">({intTenure >= intNow ? '+' : ''}{fmt(intTenure - intNow)})</span></> : 'Not possible: the payment no longer covers the interest'}</td></tr>
            </tbody>
          </table>
        </div>
        <p className="text-xs text-slate-500 mt-3">Keeping the same payment looks painless each month, but you pay interest for longer. Compare the two lines above before you choose.</p>
      </Card>

      <Card>
        <p className="font-serif font-bold mb-3" style={{ color: '#0A1628' }}>If rates rise from {oldRate}%</p>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-left text-xs text-slate-500 border-b border-gray-200">
                <th className="py-2 pr-4 font-semibold">New rate</th>
                <th className="py-2 pr-4 font-semibold">Extra per month</th>
                <th className="py-2 pr-4 font-semibold">Extra interest (higher payment)</th>
                <th className="py-2 pr-4 font-semibold">Extra months (same payment)</th>
                <th className="py-2 font-semibold">Extra interest (longer loan)</th>
              </tr>
            </thead>
            <tbody>
              {steps.map((s) => (
                <tr key={s.d} className="border-b border-gray-100">
                  <td className="py-2 pr-4">{s.r.toFixed(2)}%</td>
                  <td className="py-2 pr-4">{fmt(s.extra)}</td>
                  <td className="py-2 pr-4">{fmt(s.emiInt)}</td>
                  <td className="py-2 pr-4">{isFinite(s.t) ? (s.t - n).toFixed(1) : 'Never repaid'}</td>
                  <td className="py-2">{isFinite(s.tenInt) ? fmt(s.tenInt) : 'n/a'}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}
