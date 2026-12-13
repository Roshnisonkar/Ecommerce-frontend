import { useSelector } from 'react-redux';

export default function useAuth() {
  const { user, status, error } = useSelector((state) => state.auth);
  return {
    user,
    isAuthenticated: status === 'authenticated' && !!user,
    isLoading: status === 'loading' || status === 'idle',
    isAdmin: user?.role === 'admin' || user?.role === 'manager',
    error,
  };
}
