
import { TaxResults, BracketDetail } from '../types';
import { TAX_FREE_THRESHOLD, TAX_BRACKETS } from '../constants';

export const calculateTax = (monthlyGross: number): TaxResults => {
  const annualGross = monthlyGross * 12;
  let taxableIncome = Math.max(0, annualGross - TAX_FREE_THRESHOLD);
  let annualTax = 0;
  const bracketBreakdown: BracketDetail[] = [];

  if (taxableIncome > 0) {
    let remainingTaxable = taxableIncome;

    for (let i = 0; i < TAX_BRACKETS.length; i++) {
      const bracket = TAX_BRACKETS[i];
      let taxableInThisBracket = 0;
      let label = "";

      if (bracket.limit === null) {
        taxableInThisBracket = remainingTaxable;
        label = "Balance Above Previous Brackets";
      } else {
        taxableInThisBracket = Math.min(remainingTaxable, bracket.limit);
        label = i === 0 ? `First ₦${bracket.limit.toLocaleString()}` : `Next ₦${bracket.limit.toLocaleString()}`;
      }

      if (taxableInThisBracket > 0) {
        const taxPaid = taxableInThisBracket * bracket.rate;
        annualTax += taxPaid;
        bracketBreakdown.push({
          label: `${label} @ ${(bracket.rate * 100).toFixed(0)}%`,
          taxableAmount: taxableInThisBracket,
          taxRate: bracket.rate,
          taxPaid: taxPaid
        });
        remainingTaxable -= taxableInThisBracket;
      }
      
      if (remainingTaxable <= 0) break;
    }
  }

  const monthlyTax = annualTax / 12;
  const monthlyNet = monthlyGross - monthlyTax;

  return {
    annualGross,
    monthlyGross,
    annualTax,
    monthlyTax,
    monthlyNet,
    taxableIncome,
    bracketBreakdown
  };
};

export const formatCurrency = (value: number): string => {
  return new Intl.NumberFormat('en-NG', {
    style: 'currency',
    currency: 'NGN',
    minimumFractionDigits: 2
  }).format(value);
};
