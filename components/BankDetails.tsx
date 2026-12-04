"use client";

import { useState } from "react";
import { BANK } from "@/lib/data";

const ROWS = [
  { key: "bank", label: "Bank", value: BANK.bank },
  { key: "name", label: "Account name", value: BANK.accountName },
  { key: "number", label: "Account number", value: BANK.accountNumber },
];

export default function BankDetails() {
  const [copied, setCopied] = useState<string | null>(null);

  const copy = async (key: string, value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(key);
      setTimeout(() => setCopied((c) => (c === key ? null : c)), 2000);
    } catch {
      setCopied(null);
    }
  };

  return (
    <div className="bank">
      <div className="bank__head">
        <span className="bank__tag">Bank transfer</span>
        <span className="bank__title">Donate to AHDAI</span>
      </div>
      <dl className="bank__rows">
        {ROWS.map((r) => (
          <div key={r.key} className={r.key === "number" ? "bank__row bank__row--big" : "bank__row"}>
            <dt>{r.label}</dt>
            <dd>
              <span>{r.value}</span>
              <button type="button" className="bank__copy" onClick={() => copy(r.key, r.value)} aria-label={`Copy ${r.label}`}>
                {copied === r.key ? "Copied ✓" : "Copy"}
              </button>
            </dd>
          </div>
        ))}
      </dl>
      <p className="bank__note">
        After giving, please email us so we can thank you and confirm receipt. Only send donations to the account shown on this page.
      </p>
    </div>
  );
}
