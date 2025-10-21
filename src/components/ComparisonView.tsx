import { useState } from 'react';
import { Comparison, VoteChoice } from '../types';

interface ComparisonViewProps {
  comparison: Comparison;
  onSubmit: (choice: VoteChoice, explanation: string) => void;
  isSubmitting: boolean;
}

export const ComparisonView: React.FC<ComparisonViewProps> = ({
  comparison,
  onSubmit,
  isSubmitting,
}) => {
  const [selectedChoice, setSelectedChoice] = useState<VoteChoice>(null);
  const [explanation, setExplanation] = useState('');
  const [showExplanation, setShowExplanation] = useState(false);

  const handleVoteClick = (choice: VoteChoice) => {
    setSelectedChoice(choice);
    setShowExplanation(true);
  };

  const handleSubmit = () => {
    if (selectedChoice && explanation.trim()) {
      onSubmit(selectedChoice, explanation);
    }
  };

  const getVoteButtonClass = (choice: VoteChoice) => {
    const baseClass = 'btn-vote';
    return selectedChoice === choice ? `${baseClass} btn-vote-selected` : baseClass;
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Prompt Section */}
      <div className="mb-8">
        <h2 className="text-sm font-semibold text-primary-600 uppercase tracking-wide mb-2">
          Prompt
        </h2>
        <div className="bg-white rounded-lg shadow-md p-6 border border-gray-200">
          <p className="text-lg text-gray-800 leading-relaxed">{comparison.prompt}</p>
        </div>
      </div>

      {/* Random Selection Info */}
      {comparison.allApps.length > 2 && (
        <div className="mb-6">
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
            <div className="flex items-start">
              <svg
                className="h-5 w-5 text-blue-400 mt-0.5 mr-3 flex-shrink-0"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                />
              </svg>
              <div className="flex-1">
                <p className="text-sm text-blue-800">
                  <span className="font-semibold">Random Selection:</span> This comparison shows 2 of {comparison.allApps.length} apps, randomly selected and positioned.
                </p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Side-by-Side Comparison */}
      <div className="mb-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Left App */}
          <div className="flex flex-col">
            <h3 className="text-lg font-semibold text-gray-900 mb-3">
              {comparison.leftApp.name}
            </h3>
            <div className="iframe-container flex-1" style={{ minHeight: '600px' }}>
              <iframe
                src={comparison.leftApp.url}
                title={comparison.leftApp.name}
                className="w-full h-full"
                style={{ minHeight: '600px' }}
                sandbox="allow-scripts allow-same-origin allow-forms allow-popups"
              />
            </div>
          </div>

          {/* Right App */}
          <div className="flex flex-col">
            <h3 className="text-lg font-semibold text-gray-900 mb-3">
              {comparison.rightApp.name}
            </h3>
            <div className="iframe-container flex-1" style={{ minHeight: '600px' }}>
              <iframe
                src={comparison.rightApp.url}
                title={comparison.rightApp.name}
                className="w-full h-full"
                style={{ minHeight: '600px' }}
                sandbox="allow-scripts allow-same-origin allow-forms allow-popups"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Voting Buttons */}
      <div className="mb-8">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Which version is better?</h3>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <button
            onClick={() => handleVoteClick('left')}
            className={getVoteButtonClass('left')}
            disabled={isSubmitting}
          >
            <span className="block text-sm font-medium">Left is Better</span>
            <span className="block text-xs text-gray-500 mt-1">
              {comparison.leftApp.name}
            </span>
          </button>

          <button
            onClick={() => handleVoteClick('right')}
            className={getVoteButtonClass('right')}
            disabled={isSubmitting}
          >
            <span className="block text-sm font-medium">Right is Better</span>
            <span className="block text-xs text-gray-500 mt-1">
              {comparison.rightApp.name}
            </span>
          </button>

          <button
            onClick={() => handleVoteClick('both-good')}
            className={getVoteButtonClass('both-good')}
            disabled={isSubmitting}
          >
            <span className="block text-sm font-medium">Both are Good</span>
            <span className="block text-xs text-gray-500 mt-1">Equal quality</span>
          </button>

          <button
            onClick={() => handleVoteClick('both-bad')}
            className={getVoteButtonClass('both-bad')}
            disabled={isSubmitting}
          >
            <span className="block text-sm font-medium">Both are Bad</span>
            <span className="block text-xs text-gray-500 mt-1">Neither works</span>
          </button>
        </div>
      </div>

      {/* Explanation Section */}
      {showExplanation && (
        <div className="mb-8 animate-fade-in">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">
            Please explain your choice
          </h3>
          <div className="bg-white rounded-lg shadow-md p-6 border border-gray-200">
            <textarea
              value={explanation}
              onChange={(e) => setExplanation(e.target.value)}
              placeholder="Describe why you made this selection. What factors influenced your decision? What did you like or dislike about each version?"
              rows={6}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent resize-none text-gray-800 placeholder-gray-400"
              disabled={isSubmitting}
            />
            <div className="mt-4 flex justify-end">
              <button
                onClick={handleSubmit}
                disabled={!explanation.trim() || isSubmitting}
                className="btn-primary"
              >
                {isSubmitting ? (
                  <span className="flex items-center">
                    <svg
                      className="animate-spin -ml-1 mr-3 h-5 w-5 text-white"
                      xmlns="http://www.w3.org/2000/svg"
                      fill="none"
                      viewBox="0 0 24 24"
                    >
                      <circle
                        className="opacity-25"
                        cx="12"
                        cy="12"
                        r="10"
                        stroke="currentColor"
                        strokeWidth="4"
                      ></circle>
                      <path
                        className="opacity-75"
                        fill="currentColor"
                        d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                      ></path>
                    </svg>
                    Submitting...
                  </span>
                ) : (
                  'Submit Feedback'
                )}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
