import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import RecordsList from '../components/RecordsList';
import RecordNew from '../components/RecordNew';
import RecordDetail from '../components/RecordDetail';

const AppRoutes: React.FC = () => {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/records" replace />} />
      <Route path="/records" element={<RecordsList />} />
      <Route path="/records/new" element={<RecordNew />} />
      <Route path="/records/:id" element={<RecordDetail />} />
      {/* Optionally, add a 404 Not Found page */}
      {/* <Route path="*" element={<div>404 Not Found</div>} /> */}
    </Routes>
  );
};

export default AppRoutes;
