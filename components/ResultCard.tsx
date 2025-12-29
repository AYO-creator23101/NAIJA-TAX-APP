
import React from 'react';
import { formatCurrency } from '../utils/taxLogic';

interface ResultCardProps {
  label: string;
  value: number;
  highlight?: boolean;
}

const ResultCard: React.FC<ResultCardProps> = ({ label, value, highlight = false }) => {
  return (
    <div className={`p-6 rounded-2xl shadow-sm border transition-all ${
      highlight 
        ? 'bg-green-600 border-green-700 text-white' 
        : 'bg-white border-gray-100 text-gray-900'
    }`}>
      <p className={`text-sm font-medium mb-1 ${highlight ? 'text-green-100' : 'text-gray-500'}`}>
        {label}
      </p>
      <p className={`text-2xl md:text-3xl font-extrabold tracking-tight`}>
        {formatCurrency(value)}
      </p>
    </div>
  );
};

export default ResultCard;
