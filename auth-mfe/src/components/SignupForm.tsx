import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Alert, Box, Link, TextField, Typography } from '@mui/material';
import StyledButton from 'shared-ui/src/button/Button';
import { signupUser } from '../store/signupSlice';

type SignupFormProps = {
  onLoginClick?: () => void;
  onSignupComplete?: () => void;
};

const SignupForm: React.FC<SignupFormProps> = ({ onLoginClick, onSignupComplete }) => {
  const dispatch = useDispatch<any>();
  const { status, error } = useSelector((state: any) => state.auth.signup);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const isSubmitting = status === 'loading';

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    try {
      await dispatch(signupUser({ name, email, password })).unwrap();
      onSignupComplete?.();
    } catch {
      // The rejected request message is displayed from Redux state below.
    }
  };

  return (
    <Box component="form" onSubmit={handleSubmit} sx={{ width: '100%', maxWidth: 440, mx: 'auto' }}>
      <Typography variant="h4" component="h1" sx={{ fontWeight: 800, color: '#1a1a2e', mb: 0.5 }}>
        Create your account
      </Typography>
      <Typography variant="body1" sx={{ color: '#666', mb: 3.5, fontSize: '0.95rem' }}>
        Sign up to continue your Oracle career journey
      </Typography>

      <TextField
        fullWidth
        required
        label="Full Name"
        autoComplete="name"
        value={name}
        onChange={(event) => setName(event.target.value)}
        sx={{ mb: 2.5 }}
      />
      <TextField
        fullWidth
        required
        label="Email Address"
        type="email"
        autoComplete="email"
        value={email}
        onChange={(event) => setEmail(event.target.value)}
        sx={{ mb: 2.5 }}
      />
      <TextField
        fullWidth
        required
        label="Password"
        type="password"
        autoComplete="new-password"
        value={password}
        onChange={(event) => setPassword(event.target.value)}
        sx={{ mb: 2.5 }}
      />

      {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}

      <StyledButton type="submit" variant="contained" size="large" disabled={isSubmitting}>
        {isSubmitting ? 'Creating account…' : 'Create Account'}
      </StyledButton>

      <Typography sx={{ textAlign: 'center', color: '#333', fontWeight: 600, mt: 3 }}>
        Already have an account?{' '}
        <Link
          component="button"
          type="button"
          onClick={onLoginClick}
          underline="none"
          sx={{ color: '#d8030b', fontWeight: 700 }}
        >
          Login
        </Link>
      </Typography>
    </Box>
  );
};

export default SignupForm;