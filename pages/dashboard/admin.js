import { useEffect, useState } from 'react';
import { useRouter } from 'next/router';

export default function DashboardAdminPage() {
  const [isLoading, setIsLoading] = useState(true);
  const [showUnauthorized, setShowUnauthorized] = useState(false);
  const [showForbidden, setShowForbidden] = useState(false);
  const router = useRouter();

  useEffect(() => {
    console.log('📍 /dashboard/admin.js accessed');
    
    const timer = setTimeout(() => {
      checkAuth();
    }, 1500);
    
    return () => clearTimeout(timer);
  }, [router]);
  
  const checkAuth = () => {
    const userData = localStorage.getItem("currentUser");
    
    if (userData) {
      const user = JSON.parse(userData);
      
      // JIKA USER BIASA AKSES /dashboard/admin
      if (user.role !== 'admin') {
        console.log('⛔ FORBIDDEN: User biasa akses /dashboard/admin');
        setShowForbidden(true);
        return;
      }
      
      // JIKA ADMIN, REDIRECT KE /admin/dashboard
      console.log('🔄 Admin redirect ke /admin/dashboard');
      router.replace('/admin/dashboard');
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

  const handleGoToUserDashboard = () => {
    router.push('/user/dashboard');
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
          borderTop: '5px solid #667eea',
          borderRadius: '50%',
          animation: 'spin 1.5s linear infinite',
          marginBottom: '30px'
        }}></div>
        
        <div style={{ 
          fontSize: '28px', 
          fontWeight: 'bold',
          marginBottom: '15px',
          color: '#ffffff',
          textAlign: 'center'
        }}>
          🔐 ADMIN ACCESS CHECK
        </div>
        
        <div style={{ 
          fontSize: '16px', 
          color: '#aaa',
          textAlign: 'center',
          maxWidth: '400px',
          lineHeight: '1.6'
        }}>
          Checking authorization for /dashboard/admin...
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
          background: 'rgba(255, 68, 68, 0.1)',
          border: '3px solid #ff4444',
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
          color: '#ff6b6b',
          textAlign: 'center'
        }}>
          UNAUTHORIZED ACCESS
        </h1>
        
        <div style={{ 
          fontSize: '18px', 
          marginBottom: '15px',
          color: '#ffffff',
          textAlign: 'center',
          maxWidth: '500px'
        }}>
          ⚠️ Anda harus login terlebih dahulu untuk mengakses halaman ini!
        </div>
        
        <button
          onClick={handleGoToLogin}
          style={{
            padding: '18px 40px',
            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
            color: 'white',
            border: 'none',
            borderRadius: '10px',
            fontSize: '18px',
            fontWeight: 'bold',
            cursor: 'pointer',
            transition: 'all 0.3s',
            marginBottom: '20px'
          }}
          onMouseOver={(e) => e.target.style.transform = 'scale(1.05)'}
          onMouseOut={(e) => e.target.style.transform = 'scale(1)'}
        >
          🔐 LOGIN SEKARANG
        </button>
      </div>
    );
  }

  if (showForbidden) {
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
          background: 'rgba(220, 53, 69, 0.1)',
          border: '3px solid #dc3545',
          borderRadius: '50%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          marginBottom: '30px',
          fontSize: '50px',
          animation: 'pulse 2s infinite'
        }}>
          ⛔
        </div>
        
        <h1 style={{ 
          fontSize: '32px', 
          fontWeight: 'bold',
          marginBottom: '20px',
          color: '#dc3545',
          textAlign: 'center'
        }}>
          ACCESS FORBIDDEN
        </h1>
        
        <div style={{ 
          fontSize: '18px', 
          marginBottom: '15px',
          color: '#ffffff',
          textAlign: 'center',
          maxWidth: '500px'
        }}>
          ⛔ Anda tidak memiliki izin untuk mengakses halaman Admin!
        </div>
        
        <button
          onClick={handleGoToUserDashboard}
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
            marginBottom: '20px'
          }}
          onMouseOver={(e) => e.target.style.transform = 'scale(1.05)'}
          onMouseOut={(e) => e.target.style.transform = 'scale(1)'}
        >
          👤 KE USER DASHBOARD
        </button>
        
        <style jsx>{`
          @keyframes pulse {
            0% { transform: scale(1); opacity: 1; }
            50% { transform: scale(1.1); opacity: 0.8; }
            100% { transform: scale(1); opacity: 1; }
          }
        `}</style>
      </div>
    );
  }

  return null;
}