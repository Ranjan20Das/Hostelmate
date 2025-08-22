import React from 'react';
import { useQueries } from '../../context/QueryContext';

const ReviewQueries = () => {
  const { queries, markReviewed } = useQueries();

  return (
    <div className="bg-white p-6 rounded-xl shadow-md space-y-4">
      <h2 className="text-2xl font-semibold text-blue-800 mb-4">Review Student Queries</h2>

      {queries.length === 0 ? (
        <p className="text-gray-500">No queries submitted yet.</p>
      ) : (
        queries.map((q) => (
          <div
            key={q.id}
            className="border border-gray-300 p-4 rounded-md shadow-sm bg-blue-50"
          >
            <p className="text-gray-800 whitespace-pre-wrap">{q.text}</p>
            <button
              onClick={() => markReviewed(q.id)}
              disabled={q.reviewed}
              className={`mt-3 px-4 py-2 rounded text-sm font-medium transition ${
                q.reviewed
                  ? 'bg-gray-300 text-gray-600 cursor-not-allowed'
                  : 'bg-green-600 hover:bg-green-700 text-white'
              }`}
            >
              {q.reviewed ? 'Reviewed' : 'Mark as Reviewed'}
            </button>
          </div>
        ))
      )}
    </div>
  );
};

export default ReviewQueries;
