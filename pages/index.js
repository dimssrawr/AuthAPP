import { useEffect } from 'react';
import { useRouter } from 'next/router';

export default function HomePage() {
  const router = useRouter();

  useEffect(() => {
    // Check cookies
    const checkAuth = () => {
      const cookies = document.cookie.split(';').reduce((acc, cookie) => {
        const [key, value] = cookie.trim().split('=');
        acc[key] = value;
        return acc;
      }, {});

      if (cookies['auth-token']) {
        // Redirect ke dashboard sesuai role
        const redirectUrl = cookies['user-role'] === 'admin' 
          ? '/dashboard/admin' 
          : '/dashboard/user';
        router.push(redirectUrl);
      } else {
        router.push('/login');
      }
    };

    checkAuth();
  }, [router]);

  return (
    <div style={{
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      height: '100vh',
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      color: 'white',
      fontSize: '18px'
    }}>
      Checking authentication...
    </div>
  );
}