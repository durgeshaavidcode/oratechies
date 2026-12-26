import { configureStore} from '@reduxjs/toolkit';
import { useDispatch, useSelector } from 'react-redux';
import CandidateSearchSlice from '../views/candidate/dashboard/slice/CandidateSearch.slice';
import authReducer from '../../../auth-mfe/src/store/signupSlice';

export const store = configureStore({
  reducer: {
    CandidateSearchSlice,
    auth: authReducer,
  },
});

export const useAppDispatch = () => useDispatch();
export const useAppSelector = useSelector;