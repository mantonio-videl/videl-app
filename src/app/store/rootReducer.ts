import { combineReducers } from '@reduxjs/toolkit';
import authReducer from '../../domain/auth/store/slice';

export const rootReducer = combineReducers({
  auth: authReducer
});
