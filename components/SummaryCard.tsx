
import React from 'react';
import { Summary } from '../types';

interface SummaryCardProps {
  summary: Summary;
}

const SummaryCard: React.FC<SummaryCardProps> = ({ summary }) => {
  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 md:p-8 space-y-6 transition-all animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div>
        <h2 className="text-2xl font-bold text-gray-900 border-b pb-4">
          <i className="fas fa-heading mr-3 text-indigo-500"></i>
          {summary.title}
        </h2>
      </div>

      <div>
        <h3 className="text-lg font-semibold text-gray-800 mb-3">
          <i className="fas fa-lightbulb mr-2 text-yellow-500"></i>
          Key Takeaways
        </h3>
        <ul className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {summary.keyTakeaways.map((point, index) => (
            <li key={index} className="flex items-start bg-indigo-50/50 p-3 rounded-xl border border-indigo-100">
              <span className="text-indigo-600 font-bold mr-2">•</span>
              <span className="text-gray-700 text-sm leading-relaxed">{point}</span>
            </li>
          ))}
        </ul>
      </div>

      <div>
        <h3 className="text-lg font-semibold text-gray-800 mb-3">
          <i className="fas fa-align-left mr-2 text-indigo-500"></i>
          Detailed Summary
        </h3>
        <p className="text-gray-600 leading-relaxed text-sm md:text-base whitespace-pre-wrap bg-gray-50 p-6 rounded-2xl border border-gray-200">
          {summary.detailedSummary}
        </p>
      </div>
    </div>
  );
};

export default SummaryCard;
