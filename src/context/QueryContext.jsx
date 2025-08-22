import React, { createContext, useState, useContext } from 'react';

const QueryContext = createContext();

export const QueryProvider = ({ children }) => {
  const [queries, setQueries] = useState([]);
  const addQuery = (q) => setQueries(prev => [...prev, { id: Date.now(), text: q, reviewed: false }]);
  const markReviewed = (id) =>
    setQueries(prev => prev.map(q => q.id === id ? { ...q, reviewed: true } : q));

  return (
    <QueryContext.Provider value={{ queries, addQuery, markReviewed }}>
      {children}
    </QueryContext.Provider>
  );
};

export const useQueries = () => useContext(QueryContext);
