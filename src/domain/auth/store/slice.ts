import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { authService } from '../services/authService';
import { AuthState } from '../model/types';

export const login = createAsyncThunk(
  'auth/login',
  authService.login
);

export const register = createAsyncThunk(
  'auth/register',
  authService.register
);

const initialState: AuthState = {
  user: null,
  isAuthenticated: false
};

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
  loginSuccess(state) {
  state.user = {
    id: 'usuario-teste',
    name: 'Usuário Teste',
    email: 'teste@videl.com'
  };
  state.isAuthenticated = true;
},
  logout(state) {
    state.user = null;
    state.isAuthenticated = false;
  }
},
  extraReducers: builder => {
    builder.addCase(login.fulfilled, (state, action) => {
      state.user = action.payload;
      state.isAuthenticated = true;
    });
    builder.addCase(register.fulfilled, (state, action) => {
      state.user = action.payload;
      state.isAuthenticated = true;
    });
  }
});

export const { loginSuccess, logout } = authSlice.actions;
export default authSlice.reducer;
