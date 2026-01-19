import { useEffect, useState } from 'react';
import { useRouter } from 'next/router';

export default function DashboardUserPage() {
  const [isLoading, setIsLoading] = useState(true);
  const [showUnauthorized, setShowUnauthorized] = useState(false);
  const router = useRouter();

  useEffect(() => {
    console.log('📍 /dashboard/user.js accessed');
    
    const timer = setTimeout(() => {
      checkAuth();
    }, 1500);
    
    return () => clearTimeout(timer);
  }, [router]);
  
  const checkAuth = () => {
    const userData = localStorage.getItem("currentUser");
    
    if (userData) {
      const user = JSON.parse(userData);
      
      // JIKA ADMIN AKSES /dashboard/user
      if (user.role === 'admin') {
        console.log('⚠️ Admin akses /dashboard/user, redirect ke admin');
        router.replace('/admin/dashboard');
        return;
      }
      
      // JIKA USER BIASA, REDIRECT KE /user/dashboard
      console.log('🔄 User redirect ke /user/dashboard');
      router.replace('/user/dashboard');
    } else {
      // Tidak ada user, show unauthorized
      console.log('🔒 No auth found, show unauthorized screen');
      setShowUnauthorized(true);
    }
    
    setIsLoading(false);
  };

  const handleGoToLogin = () => {
    router.push('/login?unauthorized=true');
  };

  if (isLoading) {
    return (
      <div style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        background: '#000000',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center',
        color: 'white',
        zIndex: 9999
      }}>
        <div style={{
          width: '80px',
          height: '80px',
          border: '5px solid rgba(255,255,255,0.1)',
          borderTop: '5px solid #28a745',
          borderRadius: '50%',
          animation: 'spin 1.5s linear infinite',
          marginBottom: '30px'
        }}></div>
        
        <div style={{ 
          fontSize: '28px', 
          fontWeight: 'bold',
          marginBottom: '15px',
          color: '#ffffff'
        }}>
          👤 USER ACCESS CHECK
        </div>
        
        <div style={{ 
          fontSize: '16px', 
          color: '#aaa',
          textAlign: 'center',
          maxWidth: '400px',
          lineHeight: '1.6'
        }}>
          Checking authorization for /dashboard/user...
        </div>
        
        <style jsx>{`
          @keyframes spin {
            0% { transform: rotate(0deg); }
            100% { transform: rotate(360deg); }
          }
        `}</style>
      </div>
    );
  }

  if (showUnauthorized) {
    return (
      <div style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        background: '#000000',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center',
        color: 'white',
        zIndex: 9999,
        padding: '20px'
      }}>
        <div style={{
          width: '100px',
          height: '100px',
          background: 'rgba(255, 193, 7, 0.1)',
          border: '3px solid #ffc107',
          borderRadius: '50%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          marginBottom: '30px',
          fontSize: '50px'
        }}>
          🔒
        </div>
        
        <h1 style={{ 
          fontSize: '32px', 
          fontWeight: 'bold',
          marginBottom: '20px',
          color: '#ffc107',
          textAlign: 'center'
        }}>
          LOGIN REQUIRED
        </h1>
        
        <div style={{ 
          fontSize: '18px', 
          marginBottom: '15px',
          color: '#ffffff',
          textAlign: 'center',
          maxWidth: '500px'
        }}>
          ⚠️ Anda harus login terlebih dahulu!
        </div>
        
        <button
          onClick={handleGoToLogin}
          style={{
            padding: '18px 40px',
            background: 'linear-gradient(135deg, #28a745 0%, #2E7D32 100%)',
            color: 'white',
            border: 'none',
            borderRadius: '10px',
            fontSize: '18px',
            fontWeight: 'bold',
            cursor: 'pointer',
            transition: 'all 0.3s',
            marginTop: '20px'
          }}
          onMouseOver={(e) => e.target.style.transform = 'scale(1.05)'}
          onMouseOut={(e) => e.target.style.transform = 'scale(1)'}
        >
          🔐 LOGIN SEKARANG
        </button>
      </div>
    );
  }

  return null;
}