
import React, { useState, useCallback } from 'react';
import { TaxResults } from './types';
import { calculateTax, formatCurrency } from './utils/taxLogic';
import ResultCard from './components/ResultCard';

const App: React.FC = () => {
  const [monthlyInput, setMonthlyInput] = useState<string>('');
  const [yearlyInput, setYearlyInput] = useState<string>('');
  const [results, setResults] = useState<TaxResults | null>(null);
  const [isCopied, setIsCopied] = useState(false);

  const handleMonthlyChange = (val: string) => {
    setMonthlyInput(val);
    const num = parseFloat(val);
    if (!isNaN(num)) {
      setYearlyInput((num * 12).toString());
    } else {
      setYearlyInput('');
    }
  };

  const handleYearlyChange = (val: string) => {
    setYearlyInput(val);
    const num = parseFloat(val);
    if (!isNaN(num)) {
      setMonthlyInput((num / 12).toFixed(2));
    } else {
      setMonthlyInput('');
    }
  };

  const handleReset = () => {
    setMonthlyInput('');
    setYearlyInput('');
    setResults(null);
    setIsCopied(false);
  };

  const handleCalculate = useCallback((e: React.FormEvent) => {
    e.preventDefault();
    const amount = parseFloat(monthlyInput);
    if (!isNaN(amount) && amount >= 0) {
      const calculated = calculateTax(amount);
      setResults(calculated);
    }
  }, [monthlyInput]);

  const handleShare = async () => {
    const shareText = 'Calculate your Nigeria PAYE tax for 2025 with this simple tool!';
    const shareUrl = window.location.origin + window.location.pathname;
    
    // Data object for native share
    const shareData = {
      title: 'Naija Tax Calc 2025',
      text: shareText,
      url: shareUrl,
    };

    // 1. Primary: Native Web Share API (Best for Mobile)
    if (navigator.share) {
      try {
        await navigator.share(shareData);
        return; // Success
      } catch (err) {
        // If user cancelled, don't trigger fallbacks
        if ((err as Error).name === 'AbortError') return;
        console.warn('Native share failed:', err);
      }
    }

    // 2. Secondary: Clipboard API (Best for Desktop)
    if (navigator.clipboard && window.isSecureContext) {
      try {
        await navigator.clipboard.writeText(`${shareText} ${shareUrl}`);
        setIsCopied(true);
        setTimeout(() => setIsCopied(false), 3000);
        return; // Success
      } catch (err) {
        console.error('Clipboard copy failed:', err);
      }
    }

    // 3. Final Fallback: Direct WhatsApp Link (Most reliable for Nigerian context)
    const whatsappUrl = `https://wa.me/?text=${encodeURIComponent(shareText + ' ' + shareUrl)}`;
    window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col items-center py-8 px-4 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="max-w-md w-full text-center mb-8">
        <div className="inline-flex items-center justify-center p-3 bg-green-100 rounded-full mb-4 shadow-sm">
          <svg className="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 7h6m0 10v-3m-3 3h.01M9 17h.01M9 14h.01M12 14h.01M15 11h.01M12 11h.01M9 11h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z"></path>
          </svg>
        </div>
        <h1 className="text-3xl font-extrabold text-gray-900 tracking-tight">
          Naija Tax Calc
        </h1>
        <p className="mt-1 text-sm text-gray-500 font-medium">
          Based on Nigeria Personal Income Tax Act (2025 update)
        </p>
        <div className="mt-3 inline-flex items-center gap-1.5 px-3 py-1 bg-blue-50 text-blue-700 rounded-full text-[11px] font-bold uppercase tracking-wider border border-blue-100">
          <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
          </svg>
          PAYE for salaried individuals only
        </div>
      </div>

      {/* Main Form Card */}
      <div className="max-w-md w-full bg-white rounded-3xl shadow-xl shadow-gray-200/50 p-8 mb-6 border border-white">
        <form onSubmit={handleCalculate} className="space-y-6">
          <div className="space-y-4">
            <div>
              <label htmlFor="yearly-salary" className="block text-sm font-semibold text-gray-700 mb-2">
                Yearly Gross Salary (₦)
              </label>
              <div className="relative">
                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 text-xl font-medium">₦</span>
                <input
                  id="yearly-salary"
                  type="number"
                  inputMode="decimal"
                  step="0.01"
                  placeholder="e.g. 3,000,000"
                  value={yearlyInput}
                  onChange={(e) => handleYearlyChange(e.target.value)}
                  className="w-full pl-10 pr-4 py-4 bg-gray-50 border border-gray-200 rounded-2xl text-2xl font-bold text-gray-900 focus:ring-4 focus:ring-green-500/10 focus:border-green-500 transition-all outline-none placeholder:text-gray-300"
                />
              </div>
            </div>

            <div className="flex items-center justify-center">
              <div className="h-px bg-gray-100 flex-grow"></div>
              <span className="px-3 text-[10px] font-bold text-gray-300 uppercase tracking-widest">OR</span>
              <div className="h-px bg-gray-100 flex-grow"></div>
            </div>

            <div>
              <label htmlFor="salary" className="block text-sm font-semibold text-gray-700 mb-2">
                Monthly Gross Salary (₦)
              </label>
              <div className="relative">
                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 text-xl font-medium">₦</span>
                <input
                  id="salary"
                  type="number"
                  inputMode="decimal"
                  step="0.01"
                  required
                  placeholder="e.g. 250,000"
                  value={monthlyInput}
                  onChange={(e) => handleMonthlyChange(e.target.value)}
                  className="w-full pl-10 pr-4 py-4 bg-gray-50 border border-gray-200 rounded-2xl text-2xl font-bold text-gray-900 focus:ring-4 focus:ring-green-500/10 focus:border-green-500 transition-all outline-none placeholder:text-gray-300"
                />
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-4 gap-3">
            <button
              type="button"
              onClick={handleReset}
              className="sm:col-span-1 bg-gray-100 hover:bg-gray-200 active:scale-[0.98] text-gray-600 py-4 px-4 rounded-2xl text-sm font-bold transition-all flex items-center justify-center gap-2"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"></path>
              </svg>
              <span className="sm:hidden">Reset Fields</span>
            </button>
            <button
              type="submit"
              className="sm:col-span-3 bg-green-600 hover:bg-green-700 active:scale-[0.98] text-white py-4 px-6 rounded-2xl text-lg font-bold shadow-lg shadow-green-600/20 transition-all flex items-center justify-center gap-2"
            >
              Calculate Tax
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3"></path>
              </svg>
            </button>
          </div>
        </form>
      </div>

      {/* Results Display */}
      {results && (
        <div className="max-w-md w-full space-y-4 animate-in fade-in slide-in-from-bottom-4 duration-500 pb-12">
          <div className="grid grid-cols-1 gap-4">
            <ResultCard 
              label="Annual Tax Payable" 
              value={results.annualTax} 
            />
            <ResultCard 
              label="Monthly Tax Payable" 
              value={results.monthlyTax} 
            />
            <ResultCard 
              label="Monthly Take-home Pay" 
              value={results.monthlyNet} 
              highlight={true}
            />
          </div>
          
          <div className="text-center py-2">
            <p className="text-sm text-gray-500 font-medium">
              Share this with a colleague or friend.
            </p>
          </div>

          <button
            onClick={handleShare}
            className={`w-full py-4 px-6 rounded-2xl text-md font-bold transition-all flex items-center justify-center gap-2 mb-4 shadow-sm border-2 ${
              isCopied 
              ? 'bg-green-50 border-green-500 text-green-700' 
              : 'bg-white border-green-600/20 text-green-700 hover:bg-green-50'
            }`}
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              {isCopied ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z"></path>
              )}
            </svg>
            {isCopied ? 'Link Copied to Clipboard!' : 'Share This Calculator'}
          </button>
          
          {/* Detailed Breakdown Section */}
          <div className="bg-white border border-gray-100 rounded-3xl p-6 shadow-sm overflow-hidden">
            <h3 className="text-sm font-bold text-gray-900 mb-4 uppercase tracking-wider flex items-center gap-2">
              <span className="w-1.5 h-1.5 bg-green-500 rounded-full"></span>
              Calculation Breakdown
            </h3>
            
            <div className="space-y-3">
              <div className="flex justify-between text-sm py-1 border-b border-gray-50">
                <span className="text-gray-500">Total Annual Gross</span>
                <span className="font-semibold">{formatCurrency(results.annualGross)}</span>
              </div>
              <div className="flex justify-between text-sm py-1 border-b border-gray-50">
                <span className="text-gray-500">Tax-Free Amount (Consolidated)</span>
                <span className="font-semibold text-green-600">- {formatCurrency(800000)}</span>
              </div>
              <div className="flex justify-between text-sm py-1 border-b border-gray-100 bg-gray-50/50 -mx-2 px-2 rounded">
                <span className="text-gray-700 font-medium">Net Taxable Income</span>
                <span className="font-bold">{formatCurrency(results.taxableIncome)}</span>
              </div>

              {results.bracketBreakdown.length > 0 ? (
                <div className="pt-2">
                  <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-2">Progressive Tax Applied</p>
                  {results.bracketBreakdown.map((item, idx) => (
                    <div key={idx} className="flex justify-between text-xs py-1.5 border-b border-gray-50 last:border-0">
                      <span className="text-gray-600">{item.label}</span>
                      <span className="font-medium text-gray-900">{formatCurrency(item.taxPaid)}</span>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="pt-2 text-center text-xs text-green-600 font-medium bg-green-50 rounded-lg py-3">
                  Income below threshold. No tax applied.
                </div>
              )}
              
              <div className="flex justify-between text-sm pt-4 font-bold text-gray-900">
                <span>Total Annual Tax</span>
                <span>{formatCurrency(results.annualTax)}</span>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Footer / Disclaimer */}
      <footer className="max-w-md w-full mt-auto pt-8 pb-8 text-center">
        <p className="text-gray-400 text-[10px] uppercase tracking-widest font-bold">
          Disclaimer
        </p>
        <p className="text-gray-500 text-xs mt-1 px-4 leading-relaxed">
          This is an estimate based on simplified tax logic and not official tax advice. Actual PAYE may vary depending on local state regulations (LIRS, FIRS, etc.) and individual relief allowances.
        </p>
      </footer>
    </div>
  );
};

export default App;
