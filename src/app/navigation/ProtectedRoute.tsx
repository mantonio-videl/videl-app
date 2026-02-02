import { ReactNode } from 'react';
import { useAppSelector } from '../../hooks/useAppSelector';
import { selectIsAuthenticated } from '../../domain/auth/store/selectors';

type Props = {
  children: ReactNode;
};

export function ProtectedRoute({ children }: Props) {
  const isAuthenticated = useAppSelector(selectIsAuthenticated);
  return isAuthenticated ? children : null;
}
