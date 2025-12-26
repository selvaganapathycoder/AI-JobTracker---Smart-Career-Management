import React, { useState } from 'react';

const ResumeAnalyzer: React.FC = () => {
  const [analysis, setAnalysis] = useState<string>('');

  const handleAnalyze = () => {
    // TODO: Implement AI analysis logic
    setAnalysis('Your resume looks great! It has strong keywords and clear structure.');
  };

  return (
    <div className="bg-white p-6 rounded-lg shadow-md">
      <h2 className="text-xl font-semibold mb-4">Resume Analysis</h2>
      <button
        onClick={handleAnalyze}
        className="bg-green-500 text-white px-4 py-2 rounded mb-4"
      >
        Analyze Resume
      </button>
      {analysis && (
        <div className="p-4 bg-gray-100 rounded">
          <p>{analysis}</p>
        </div>
      )}
    </div>
  );
};

export default ResumeAnalyzer;