"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight, IndianRupee, Percent, Calendar } from "lucide-react";

function formatINR(value: number): string {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(Math.round(value));
}

export function EmiCalculatorWidget() {
  const [loanAmount, setLoanAmount] = useState(4000000); // ₹40 Lakhs
  const [interestRate, setInterestRate] = useState(8.75); // 8.75% p.a.
  const [tenureYears, setTenureYears] = useState(20); // 20 years

  const { emi, totalInterest, totalPayment, principalPct, interestPct } =
    useMemo(() => {
      const principal = Math.max(100000, loanAmount);
      const monthlyRate = interestRate / 12 / 100;
      const months = Math.max(12, tenureYears * 12);

      let monthlyEmi = 0;
      if (monthlyRate === 0) {
        monthlyEmi = principal / months;
      } else {
        const factor = Math.pow(1 + monthlyRate, months);
        monthlyEmi = (principal * monthlyRate * factor) / (factor - 1);
      }

      const totalPay = monthlyEmi * months;
      const totalInt = Math.max(0, totalPay - principal);
      const pPct = totalPay > 0 ? (principal / totalPay) * 100 : 100;
      const iPct = 100 - pPct;

      return {
        emi: monthlyEmi,
        totalInterest: totalInt,
        totalPayment: totalPay,
        principalPct: pPct,
        interestPct: iPct,
      };
    }, [loanAmount, interestRate, tenureYears]);

  return (
    <div className="grid lg:grid-cols-12 gap-8 items-start">
      {/* Sliders Panel */}
      <div className="lg:col-span-7 rounded-2xl bg-white border border-border-warm shadow-sm p-6 sm:p-8 space-y-8">
        {/* Loan Amount */}
        <div className="space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <label
              htmlFor="emi-loan-amount"
              className="inline-flex items-center gap-2 text-sm font-semibold text-navy"
            >
              <IndianRupee className="w-4 h-4 text-gold-dark" />
              <span>Loan Amount</span>
            </label>
            <div className="rounded-xl bg-cream border border-border-warm px-4 py-1.5 text-sm font-bold text-navy">
              {formatINR(loanAmount)}
            </div>
          </div>
          <input
            id="emi-loan-amount"
            type="range"
            min={500000}
            max={30000000}
            step={100000}
            value={loanAmount}
            onChange={(e) => setLoanAmount(Number(e.target.value))}
            className="w-full accent-navy cursor-pointer"
          />
          <div className="flex justify-between text-xs text-muted">
            <span>₹5 Lakhs</span>
            <span>₹1.5 Cr</span>
            <span>₹3 Cr</span>
          </div>
        </div>

        {/* Interest Rate */}
        <div className="space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <label
              htmlFor="emi-interest-rate"
              className="inline-flex items-center gap-2 text-sm font-semibold text-navy"
            >
              <Percent className="w-4 h-4 text-gold-dark" />
              <span>Interest Rate (% p.a.)</span>
            </label>
            <div className="rounded-xl bg-cream border border-border-warm px-4 py-1.5 text-sm font-bold text-navy">
              {interestRate.toFixed(2)}%
            </div>
          </div>
          <input
            id="emi-interest-rate"
            type="range"
            min={6.5}
            max={15}
            step={0.05}
            value={interestRate}
            onChange={(e) => setInterestRate(Number(e.target.value))}
            className="w-full accent-navy cursor-pointer"
          />
          <div className="flex justify-between text-xs text-muted">
            <span>6.5%</span>
            <span>10.75%</span>
            <span>15.0%</span>
          </div>
        </div>

        {/* Tenure */}
        <div className="space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <label
              htmlFor="emi-tenure"
              className="inline-flex items-center gap-2 text-sm font-semibold text-navy"
            >
              <Calendar className="w-4 h-4 text-gold-dark" />
              <span>Loan Tenure (Years)</span>
            </label>
            <div className="rounded-xl bg-cream border border-border-warm px-4 py-1.5 text-sm font-bold text-navy">
              {tenureYears} Years ({tenureYears * 12} Months)
            </div>
          </div>
          <input
            id="emi-tenure"
            type="range"
            min={1}
            max={30}
            step={1}
            value={tenureYears}
            onChange={(e) => setTenureYears(Number(e.target.value))}
            className="w-full accent-navy cursor-pointer"
          />
          <div className="flex justify-between text-xs text-muted">
            <span>1 Year</span>
            <span>15 Years</span>
            <span>30 Years</span>
          </div>
        </div>

        <p className="text-xs text-muted pt-2 border-t border-border-warm">
          Note: Figures shown are indicative estimates for planning purposes.
          Final EMI, interest rate, and eligibility depend on your lending bank.
        </p>
      </div>

      {/* Results Panel */}
      <div className="lg:col-span-5 rounded-2xl bg-gradient-to-br from-navy-dark via-navy to-navy-light text-cream border border-gold/35 shadow-xl p-6 sm:p-8 space-y-6">
        <div>
          <span className="text-xs font-semibold uppercase tracking-widest text-gold">
            Estimated Monthly EMI
          </span>
          <p className="font-heading text-4xl sm:text-5xl font-bold text-gold mt-2">
            {formatINR(emi)}
          </p>
          <p className="text-xs text-cream/70 mt-1">per month</p>
        </div>

        {/* Visual Proportion Bar */}
        <div className="space-y-2">
          <div className="h-3.5 w-full rounded-full overflow-hidden bg-navy-dark flex">
            <div
              style={{ width: `${principalPct}%` }}
              className="bg-gold h-full transition-all duration-300"
              title="Principal Amount"
            />
            <div
              style={{ width: `${interestPct}%` }}
              className="bg-cream/40 h-full transition-all duration-300"
              title="Total Interest"
            />
          </div>
          <div className="flex items-center justify-between text-xs text-cream/80">
            <span className="inline-flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-gold" />
              Principal ({principalPct.toFixed(0)}%)
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-cream/40" />
              Interest ({interestPct.toFixed(0)}%)
            </span>
          </div>
        </div>

        <dl className="space-y-3 pt-4 border-t border-gold/25 text-sm">
          <div className="flex justify-between gap-4">
            <dt className="text-cream/75">Principal Loan Amount</dt>
            <dd className="font-semibold text-cream">{formatINR(loanAmount)}</dd>
          </div>
          <div className="flex justify-between gap-4">
            <dt className="text-cream/75">Total Interest Payable</dt>
            <dd className="font-semibold text-gold-light">
              {formatINR(totalInterest)}
            </dd>
          </div>
          <div className="flex justify-between gap-4 pt-3 border-t border-gold/20 text-base">
            <dt className="font-semibold text-cream">Total Payment</dt>
            <dd className="font-bold text-gold">{formatINR(totalPayment)}</dd>
          </div>
        </dl>

        <div className="pt-2 space-y-2.5">
          <Link
            href="/contact#enquiry-form"
            className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-gold px-5 py-3 text-sm font-semibold text-navy hover:bg-gold-light transition-colors"
          >
            <span>Request Home Loan Assistance</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
          <Link
            href="/blog/home-loan-documents-checklist"
            className="w-full inline-flex items-center justify-center rounded-xl border border-gold/40 px-5 py-2.5 text-xs font-semibold text-cream hover:bg-navy-light transition-colors"
          >
            View Home Loan Documents Checklist
          </Link>
        </div>
      </div>
    </div>
  );
}

