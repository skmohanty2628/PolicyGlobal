'use client';
import { useState } from 'react';
import { Card, NumField, Result } from './ui';

const usd = (n: number) => (isFinite(n) ? new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(n) : '—');

export default function CdPenaltyCalculator() {
  const [deposit, setDeposit] = useState(20000);
  const [rate, setRate] = useState(4.0);
  const [term, setTerm] = useState(24);
  const [held, setHeld] = useState(4);
  const [penaltyDays, setPenaltyDays] = useState(180);
  const [newRate, setNewRate] = useState(5.0);

  const heldM = Math.min(held, term);
  const left = Math.max(0, term - heldM);
  const earned = deposit * (rate / 100) * (heldM / 12);
  const penalty = deposit * (rate / 100) * (penaltyDays / 365);
  const net = earned - penalty;
  const received = deposit + net;
  const shortfall = Math.max(0, penalty - earned);

  // Switching: extra interest on the original deposit over the months left, versus the penalty
  const extra = deposit * ((newRate - rate) / 100) * (left / 12);
  const switchNet = extra - penalty;
  const gapNeeded = left > 0 && deposit > 0 ? (penalty / (deposit * (left / 12))) * 100 : Infinity;

  return (
    <div className="space-y-6">
      <Card>
        <div className="grid grid-cols-2 gap-4">
          <NumField label="Amount in the CD" value={deposit} onChange={setDeposit} step={1000} suffix="$" />
          <NumField label="CD interest rate" value={rate} onChange={setRate} step={0.05} suffix="%" hint="Simple annual rate. APY is slightly higher" />
          <NumField label="CD term" value={term} onChange={setTerm} step={1} suffix="months" />
          <NumField label="Months already held" value={held} onChange={setHeld} step={1} suffix="months" />
          <NumField label="Penalty, in days of interest" value={penaltyDays} onChange={setPenaltyDays} step={30} suffix="days" hint="Check your account agreement. Common: 90 days (up to 1 year), 180 days (longer terms)" />
          <NumField label="Rate on a new CD you could switch to" value={newRate} onChange={setNewRate} step={0.05} suffix="%" />
        </div>
      </Card>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="sm:col-span-3"><Result big label="You would receive" value={usd(received)} /></div>
        <Result label="Interest earned so far" value={usd(earned)} />
        <Result label="Early withdrawal penalty" value={usd(penalty)} />
        <Result label={shortfall > 0 ? 'Taken from your principal' : 'Interest left after penalty'} value={usd(shortfall > 0 ? shortfall : net)} />
      </div>
      <p className="text-sm rounded-lg p-3 border text-slate-700 bg-slate-50 border-slate-200">
        {shortfall > 0
          ? `After ${heldM} months you have earned ${usd(earned)}, but the penalty is ${usd(penalty)}, so the bank takes ${usd(shortfall)} out of your original deposit.`
          : `After ${heldM} months your interest of ${usd(earned)} covers the ${usd(penalty)} penalty, so your principal is untouched.`}
      </p>
      <Card>
        <p className="font-serif font-bold mb-3" style={{ color: '#0A1628' }}>Does switching to a higher rate pay?</p>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <Result label={`Extra interest over ${left} months left`} value={usd(extra)} />
          <Result label="Gain (loss) after the penalty" value={usd(switchNet)} />
          <Result label="Rate gap needed to break even" value={isFinite(gapNeeded) ? `${gapNeeded.toFixed(2)} points` : 'n/a'} />
        </div>
        <p className="text-xs text-slate-500 mt-3">The comparison assumes the new CD pays its rate on your original deposit for the months left on the old one. It ignores compounding, taxes and any fees on the new account, and treats the penalty as a pure cost.</p>
      </Card>
    </div>
  );
}
