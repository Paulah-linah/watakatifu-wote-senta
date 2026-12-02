import React from 'react';

/**
 * "Payment" note. Payment details (Paybill, bank account) are deliberately not published on the website:
 * the office shares how to pay once it has confirmed the booking and the amount due.
 */
export const PaymentDetails: React.FC<{
  /** Accepted for existing call sites; the reference is already shown on the confirmation screen. */
  reference?: string;
  compact?: boolean;
  className?: string;
  /** Overrides the default heading ("Payment"). */
  title?: string;
  /** Overrides the default text ("Payment is upon inquiry."). */
  intro?: React.ReactNode;
}> = ({ compact = false, className = '', title = 'Payment', intro }) => (
  <section aria-labelledby="payment-heading" className={className}>
    <p className="eyebrow">Payments</p>
    <h2 id="payment-heading" className={`mt-2 font-serif font-semibold text-sky-950 ${compact ? 'text-2xl' : 'text-3xl'}`}>
      {title}
    </h2>
    <p className="mt-2 text-sm text-stone-600 leading-relaxed">
      {intro ?? 'Payment is upon inquiry.'}
    </p>
  </section>
);
