
import { TaxBracket } from './types';

// The first NGN 800,000 is tax-free as per the new law requirement
export const TAX_FREE_THRESHOLD = 800000;

// Progressive tax brackets for income ABOVE the threshold
// Note: These are standard progressive rates often used in Nigerian PITA, 
// applied to the taxable balance after the threshold.
export const TAX_BRACKETS: TaxBracket[] = [
  { limit: 300000, rate: 0.07 },   // Next 300k @ 7%
  { limit: 300000, rate: 0.11 },   // Next 300k @ 11%
  { limit: 500000, rate: 0.15 },   // Next 500k @ 15%
  { limit: 500000, rate: 0.19 },   // Next 500k @ 19%
  { limit: 1600000, rate: 0.21 },  // Next 1.6m @ 21%
  { limit: null, rate: 0.24 }      // Above @ 24%
];
