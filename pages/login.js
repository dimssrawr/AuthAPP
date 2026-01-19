import { useState, useEffect } from "react";
import { useRouter } from "next/router";

const setAuthCookies = (user) => {
  if (typeof document !== 'undefined') {
    const token = `${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
    
    document.cookie = `auth-token=${token}; path=/; max-age=86400; SameSite=Strict`;
    document.cookie = `user-role=${user.role}; path=/; max-age=86400; SameSite=Strict`;
    document.cookie = `user-name=${encodeURIComponent(user.name)}; path=/; max-age=86400; SameSite=Strict`;
    document.cookie = `user-email=${user.email}; path=/; max-age=86400; SameSite=Strict`;
  }
};

export default function LoginPage() {
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [error, setError] = useState("");
  const [unauthorizedMsg, setUnauthorizedMsg] = useState("");
  const [forbiddenMsg, setForbiddenMsg] = useState("");
  const router = useRouter();

  const defaultUsers = [
    { email: "admindims@gmail.com", password: "admin123", name: "Admin Toko Sepatu", role: "admin" },
    { email: "user@gmail.com", password: "user123", name: "Customer Sepatu", role: "user" }
  ];

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const urlParams = new URLSearchParams(window.location.search);
      const unauthorized = urlParams.get('unauthorized');
      const forbidden = urlParams.get('forbidden');
      
      if (unauthorized === 'true') {
        setUnauthorizedMsg("⚠️ Anda harus login terlebih dahulu!");
      }
      
      if (forbidden === 'true') {
        setForbiddenMsg("⛔ Akses ditolak! Hanya admin yang boleh mengakses halaman admin.");
      }
    }
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");
    setUnauthorizedMsg("");
    setForbiddenMsg("");

    if (isLogin) {
      const storedUsers = JSON.parse(localStorage.getItem("users") || "[]");
      const allUsers = [...defaultUsers, ...storedUsers];
      
      const user = allUsers.find(u => u.email === email && u.password === password);
      
      if (user) {
        localStorage.setItem("currentUser", JSON.stringify(user));
        setAuthCookies(user);
        
        if (user.role === "admin") {
          router.push("/admin/dashboard");
        } else {
          router.push("/user/dashboard");
        }
      } else {
        setError("Email atau password salah!");
      }
    } else {
      if (!name || !email || !password) {
        setError("Semua field harus diisi!");
        return;
      }
      
      if (password.length < 6) {
        setError("Password minimal 6 karakter!");
        return;
      }

      const storedUsers = JSON.parse(localStorage.getItem("users") || "[]");
      const allUsers = [...defaultUsers, ...storedUsers];
      
      if (allUsers.some(u => u.email === email)) {
        setError("Email sudah terdaftar!");
        return;
      }

      const newUser = {
        email,
        password,
        name,
        role: "user"
      };

      localStorage.setItem("users", JSON.stringify([...storedUsers, newUser]));
      localStorage.setItem("currentUser", JSON.stringify(newUser));
      setAuthCookies(newUser);
      
      router.push("/user/dashboard");
    }
  };

  return (
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '20px'
    }}>
      <div style={{
        width: '100%',
        maxWidth: '400px',
        background: 'white',
        borderRadius: '12px',
        padding: '30px',
        boxShadow: '0 10px 30px rgba(0,0,0,0.2)'
      }}>
        <h1 style={{ 
          fontSize: '24px', 
          fontWeight: 'bold', 
          color: '#333',
          marginBottom: '8px',
          textAlign: 'center'
        }}>
          {isLogin ? '🔐 Login' : '📝 Register'}
        </h1>
        
        {unauthorizedMsg && (
          <div style={{
            padding: '12px',
            background: '#fff3cd',
            color: '#856404',
            borderRadius: '8px',
            marginBottom: '16px',
            fontSize: '14px',
            textAlign: 'center',
            border: '2px solid #ffeaa7',
            fontWeight: 'bold'
          }}>
            ⚠️ {unauthorizedMsg}
          </div>
        )}
        
        {forbiddenMsg && (
          <div style={{
            padding: '12px',
            background: '#f8d7da',
            color: '#721c24',
            borderRadius: '8px',
            marginBottom: '16px',
            fontSize: '14px',
            textAlign: 'center',
            border: '2px solid #f5c6cb',
            fontWeight: 'bold'
          }}>
            ⛔ {forbiddenMsg}
          </div>
        )}
        
        <form onSubmit={handleSubmit}>
          {!isLogin && (
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Nama Lengkap"
              style={{
                width: '100%',
                padding: '12px 16px',
                border: '1px solid #ddd',
                borderRadius: '8px',
                fontSize: '14px',
                marginBottom: '16px',
                boxSizing: 'border-box'
              }}
            />
          )}

          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Email"
            style={{
              width: '100%',
              padding: '12px 16px',
              border: '1px solid #ddd',
              borderRadius: '8px',
              fontSize: '14px',
              marginBottom: '16px',
              boxSizing: 'border-box'
            }}
          />

          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Password"
            style={{
              width: '100%',
              padding: '12px 16px',
              border: '1px solid #ddd',
              borderRadius: '8px',
              fontSize: '14px',
              marginBottom: '20px',
              boxSizing: 'border-box'
            }}
          />

          {error && (
            <div style={{
              padding: '10px',
              background: '#ffe6e6',
              color: '#d32f2f',
              borderRadius: '6px',
              marginBottom: '16px',
              fontSize: '14px',
              textAlign: 'center'
            }}>
              ⚠️ {error}
            </div>
          )}

          <button
            type="submit"
            style={{
              width: '100%',
              padding: '12px',
              background: '#667eea',
              color: 'white',
              border: 'none',
              borderRadius: '8px',
              fontSize: '14px',
              fontWeight: '600',
              cursor: 'pointer',
              marginTop: '8px'
            }}
          >
            {isLogin ? 'Login' : 'Daftar'}
          </button>
        </form>

        <div style={{ textAlign: 'center', marginTop: '20px', paddingTop: '20px', borderTop: '1px solid #eee' }}>
          <button
            onClick={() => {
              setIsLogin(!isLogin);
              setError("");
              setUnauthorizedMsg("");
              setForbiddenMsg("");
            }}
            style={{
              background: 'none',
              border: 'none',
              color: '#667eea',
              cursor: 'pointer',
              fontSize: '14px',
              fontWeight: '500'
            }}
          >
            {isLogin ? 'Belum punya akun? Daftar disini' : 'Sudah punya akun? Login disini'}
          </button>
        </div>

        <div style={{ 
          marginTop: '24px', 
          padding: '12px', 
          background: '#f8f9fa', 
          borderRadius: '8px',
          fontSize: '12px',
          color: '#666',
          borderLeft: '4px solid #667eea'
        }}>
          <div style={{ fontWeight: '600', marginBottom: '4px', color: '#333' }}>
            Akun Demo:
          </div>
          <div><strong>Admin:</strong> admindims@gmail.com / admin123</div>
          <div style={{ fontSize: '11px', color: '#888', marginBottom: '5px' }}>
            → Redirect ke /admin/dashboard (Edit produk)
          </div>
          <div><strong>User:</strong> user@gmail.com / user123</div>
          <div style={{ fontSize: '11px', color: '#888', marginBottom: '5px' }}>
            → Redirect ke /user/dashboard (Belanja)
          </div>
        </div>
      </div>
    </div>
  );
}