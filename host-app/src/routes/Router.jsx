import React, { Suspense } from 'react';
import { BrowserRouter, Routes, Route, useNavigate, Navigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { useIdleTimer } from 'react-idle-timer';
import { Button, Dialog, DialogActions, DialogContent, DialogTitle, Typography } from '@mui/material';
import RemoteErrorBoundary from '../utils/RemoteErrorBoundary';
import { getAccessToken } from '../../../auth-mfe/src/services/accessToken';
import { logoutUser } from '../../../auth-mfe/src/store/signupSlice';

const CandidateApplication = React.lazy(() => import('application_mfe/Application'));
const LoginCard = React.lazy(() => import('auth_mfe/Auth'));
const AdminPage = React.lazy(() => import('admin_mfe/Admin'));
const INACTIVITY_LIMIT_MS = 5 * 60 * 1000;

const SessionTimeout = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const loginStatus = useSelector((state) => state.auth.login.status);
  const [open, setOpen] = React.useState(false);
  const isAuthenticated = Boolean(getAccessToken()) && loginStatus !== 'failed';

  useIdleTimer({
    timeout: INACTIVITY_LIMIT_MS,
    disabled: !isAuthenticated,
    throttle: 500,
    events: ['pointerdown', 'pointermove', 'keydown', 'wheel', 'touchstart'],
    onIdle: () => {
      setOpen(true);
      dispatch(logoutUser());
      navigate('/auth', { replace: true, state: { sessionExpired: true } });
    },
  });

  return (
    <Dialog open={open} disableEscapeKeyDown onClose={() => {}} aria-labelledby="session-timeout-title">
      <DialogTitle id="session-timeout-title">Session timed out</DialogTitle>
      <DialogContent>
        <Typography>Your session ended after 5 minutes of inactivity. Please log in again.</Typography>
      </DialogContent>
      <DialogActions>
        <Button
          onClick={() => {
            setOpen(false);
            navigate('/auth', { replace: true });
          }}
          variant="contained"
        >
          Continue to login
        </Button>
      </DialogActions>
    </Dialog>
  );
};

const AuthRoute = () => {
  const navigate = useNavigate();

  if (getAccessToken()) {
    return <Navigate to="/" replace />;
  }

  const handleLogin = (e) => {
    if (e?.preventDefault) {
      e.preventDefault();
    }

    navigate('/');
  };

  return <LoginCard handleLogin={handleLogin} />;
};

const LandingRoute = () => {
  if (!getAccessToken()) {
    return <AuthRoute />;
  }

  return <CandidateApplication />;
};

const AppRouter = () => {
  return (
    <BrowserRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
      <SessionTimeout />
      <Suspense fallback={<div>Loading...</div>}>
        <Routes>
          <Route path="/" element={<LandingRoute />} />
          <Route path="/auth" element={<AuthRoute />} />
          <Route
            path="/admin/*"
            element={
              <RemoteErrorBoundary>
                <Suspense fallback={<div style={{ padding: '20px' }}>Loading admin...</div>}>
                  <AdminPage />
                </Suspense>
              </RemoteErrorBoundary>
            }
          />
          <Route path="/*" element={<CandidateApplication />} />
        </Routes>
      </Suspense>
    </BrowserRouter>
  );
};

export default AppRouter;   