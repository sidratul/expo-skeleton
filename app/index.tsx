import { Redirect } from 'expo-router';

import { useAuth } from '@/providers/auth';

export default function IndexRoute() {
  const { isAuthenticated } = useAuth();

  return <Redirect href={isAuthenticated ? '/dashboard' : '/login'} />;
}
