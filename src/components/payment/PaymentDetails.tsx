import React from 'react';

/**
 * "Payment" note. Payment details (Paybill, bank account) are deliberately not published on the website:
 * the office shares how to pay once it has confirmed the booking and the amount due.
 */
export const PaymentDetails: React.FC<{
  reference?: string;
  compact?: boolean;
  className?: string;
  /** Overrides the default heading ("Payment"). */
  title?: string;
  /** Overrides the default explanation paragraph. */
  intro?: React.ReactNode;
}> = ({ reference, compact = false, className = '', title = 'Payment', intro }) => (
  <section aria-labelledby="payment-heading" className={className}>
    <p className="eyebrow">Payments</p>
    <h2 id="payment-heading" className={`mt-2 font-serif font-semibold text-sky-950 ${compact ? 'text-2xl' : 'text-3xl'}`}>
      {title}
    </h2>
    <p className="mt-2 text-sm text-stone-600 leading-relaxed">
      {intro ?? (
        <>
          Payment is arranged on inquiry. Once our office has confirmed your booking and the amount due, we will tell you how to pay.
          {reference && (
            <>
              {' '}
              Please quote your reference <strong className="font-mono text-sky-900">{reference}</strong> when you get in touch.
            </>
          )}
        </>
      )}
    </p>
  </section>
);
