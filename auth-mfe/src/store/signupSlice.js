import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import api from '../services/api';
import { clearAccessToken, getAccessToken, setAccessToken } from '../services/accessToken';

const getErrorMessage = (error, fallback) =>
  error.response?.data?.message || error.response?.data?.error || error.message || fallback;

const isUnknownUserError = (error) => {
  const status = error.response?.status;
  const code = error.response?.data?.code;
  const message = getErrorMessage(error, '').toLowerCase();

  return status === 404 || code === 'USER_NOT_FOUND' ||
    message.includes('user not found') ||
    message.includes('user does not exist') ||
    message.includes('account not found');
};

export const loginUser = createAsyncThunk(
  'auth/login',
  async ({ username, password }, { rejectWithValue }) => {
    try {
      clearAccessToken();
      const response = await api.post('/auth/login', { username, password });
      const { token, username: authenticatedUsername } = response.data;

      if (!token) {
        return rejectWithValue('The login response did not include an access token.');
      }

      setAccessToken(token);

      // Keep the token out of Redux state and Redux DevTools actions.
      return { username: authenticatedUsername || username };
    } catch (error) {
      return rejectWithValue({
        message: getErrorMessage(error, 'Unable to log in.'),
        userNotFound: isUnknownUserError(error),
      });
    }
  },
);

export const signupUser = createAsyncThunk(
  'auth/signup',
  async ({ email, password, name }, { rejectWithValue }) => {
    try {
      const response = await api.post('/auth/signup', { email, password, name });

      return response.data;
    } catch (error) {
      return rejectWithValue(getErrorMessage(error, 'Unable to create your account.'));
    }
  },
);

const signupSlice = createSlice({
  name: 'auth',
  initialState: {
    login: { data: null, status: 'idle', error: null },
    signup: { data: null, status: 'idle', error: null },
  },
  reducers: {
    clearAuthState: (state) => {
      state.login = { data: null, status: 'idle', error: null };
      state.signup = { data: null, status: 'idle', error: null };
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(loginUser.pending, (state) => {
        state.login.status = 'loading';
        state.login.data = null;
        state.login.error = null;
      })
      .addCase(loginUser.fulfilled, (state, action) => {
        state.login.status = 'succeeded';
        state.login.data = action.payload;
      })
      .addCase(loginUser.rejected, (state, action) => {
        state.login.status = 'failed';
        state.login.data = null;
        state.login.error = action.payload?.message || action.error.message || 'Unable to log in.';
      })
      .addCase(signupUser.pending, (state) => {
        state.signup.status = 'loading';
        state.signup.error = null;
      })
      .addCase(signupUser.fulfilled, (state, action) => {
        state.signup.status = 'succeeded';
        state.signup.data = action.payload;
      })
      .addCase(signupUser.rejected, (state, action) => {
        state.signup.status = 'failed';
        state.signup.error = action.payload || action.error.message || 'Unable to create your account.';
      });
  },
});

const { clearAuthState } = signupSlice.actions;
export const logoutUser = () => (dispatch) => {
  const token = getAccessToken();

  if (token) {
    api.post('/auth/logout', {}, {
      headers: { Authorization: `Bearer ${token}` },
      timeout: 3000,
    }).catch(() => {
      // Clear local auth even when the logout endpoint cannot be reached.
    });
  }

  clearAccessToken();
  dispatch(clearAuthState());
};

export default signupSlice.reducer;