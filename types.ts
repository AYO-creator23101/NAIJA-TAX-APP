
export interface TaxBracket {
  limit: number | null; // null means "above"
  rate: number; // percentage as decimal (e.g. 0.07 for 7%)
}

export interface BracketDetail {
  label: string;
  taxableAmount: number;
  taxRate: number;
  taxPaid: number;
}

export interface TaxResults {
  annualGross: number;
  monthlyGross: number;
  annualTax: number;
  monthlyTax: number;
  monthlyNet: number;
  taxableIncome: number;
  bracketBreakdown: BracketDetail[];
}
