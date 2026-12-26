import React from 'react';
import { Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { getAccessToken } from '../../auth-mfe/src/services/accessToken';
import CandidateLandingPage from '../../host-app/src/views/candidate/landing-page/index';
import CandidateDashboard from '../../host-app/src/views/candidate/dashboard/index';
import CandidateApplications from '../../host-app/src/views/candidate/application/index';
import EditProfilePage from '../../host-app/src/views/candidate/profile/index';
import JobsListPage from '../../host-app/src/views/candidate/job/index';

const CandidateRoute = ({ children }) => {
  const location = useLocation();

  if (!getAccessToken()) {
    return <Navigate to="/auth" replace state={{ from: location }} />;
  }

  return children;
};

const Application = () => (
  <Routes>
    <Route path="/" element={<CandidateLandingPage />} />
    <Route
      path="/dashboard"
      element={<CandidateRoute><CandidateDashboard /></CandidateRoute>}
    />
    <Route
      path="/applications"
      element={<CandidateRoute><CandidateApplications /></CandidateRoute>}
    />
    <Route
      path="/profile/edit"
      element={<CandidateRoute><EditProfilePage /></CandidateRoute>}
    />
    <Route path="/jobs" element={<CandidateRoute><JobsListPage /></CandidateRoute>} />
  </Routes>
);

export default Application;
