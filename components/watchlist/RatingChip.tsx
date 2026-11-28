// The valuation verdict as a small chip, for the ledger and the expanded row.
import React from 'react';

const CLS: Record<string, string> = {
  'STRONG BUY': 'r-sb', BUY: 'r-b', HOLD: 'r-h', OVERVALUED: 'r-o',
};

export const RatingChip: React.FC<{ rating: string }> = ({ rating }) => (
  <span className={`rate ${CLS[rating] ?? 'r-h'}`} title={`Valuation model: ${rating.toLowerCase()} (five-year expected return)`}>
    {rating === 'OVERVALUED' ? 'OVERVALUED' : rating}
  </span>
);
