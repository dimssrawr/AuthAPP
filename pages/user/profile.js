// pages/user/profile.js
import { useState, useEffect } from "react";
import { useRouter } from "next/router";

export default function ProfilePage() {
  const [user, setUser] = useState(null);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    currentPassword: "",
    newPassword: "",
    confirmPassword: ""
  });
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const router = useRouter();

  useEffect(() => {
    const userData = localStorage.getItem("currentUser");
    
    if (!userData) {
      router.push("/login");
      return;
    }
    
    const parsedUser = JSON.parse(userData);
    
    if (parsedUser.role === "admin") {
      router.push("/admin/dashboard");
      return;
    }
    
    setUser(parsedUser);
    setFormData({
      ...formData,
      name: parsedUser.name,
      email: parsedUser.email
    });
  }, [router]);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setMessage("");
    setError("");

    // Validasi
    if (formData.newPassword && formData.newPassword !== formData.confirmPassword) {
      setError("Password baru dan konfirmasi tidak cocok!");
      return;
    }

    if (formData.newPassword && formData.newPassword.length < 6) {
      setError("Password minimal 6 karakter!");
      return;
    }

    // Ambil semua user dari localStorage
    const storedUsers = JSON.parse(localStorage.getItem("users") || "[]");
    const defaultUsers = [
      { email: "admin@example.com", password: "admin123", name: "Admin User", role: "admin" },
      { email: "user@example.com", password: "user123", name: "Regular User", role: "user" }
    ];
    const allUsers = [...defaultUsers, ...storedUsers];

    // Cari user saat ini
    const currentUserIndex = allUsers.findIndex(u => u.email === user.email);
    
    if (currentUserIndex === -1) {
      setError("User tidak ditemukan!");
      return;
    }

    // Verifikasi password saat ini jika mau ganti password
    if (formData.currentPassword && allUsers[currentUserIndex].password !== formData.currentPassword) {
      setError("Password saat ini salah!");
      return;
    }

    // Update user data
    const updatedUser = {
      ...allUsers[currentUserIndex],
      name: formData.name,
      email: formData.email,
      ...(formData.newPassword && { password: formData.newPassword })
    };

    // Update di allUsers
    if (currentUserIndex < defaultUsers.length) {
      // Default user (tidak bisa diubah)
      setError("User default tidak bisa diubah!");
      return;
    } else {
      // Custom user (bisa diubah)
      storedUsers[currentUserIndex - defaultUsers.length] = updatedUser;
      localStorage.setItem("users", JSON.stringify(storedUsers));
    }

    // Update currentUser di localStorage
    localStorage.setItem("currentUser", JSON.stringify(updatedUser));

    setMessage("Profile berhasil diperbarui!");
    
    // Reset form password
    setFormData({
      ...formData,
      currentPassword: "",
      newPassword: "",
      confirmPassword: ""
    });

    // Update state user
    setUser(updatedUser);
  };

  const handleLogout = () => {
    localStorage.removeItem("currentUser");
    router.push("/login");
  };

  if (!user) {
    return (
      <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh' }}>
        Loading...
      </div>
    );
  }

  return (
    <div style={{ minHeight: '100vh', background: '#f5f5f5' }}>
      {/* HEADER */}
      <div style={{ 
        background: 'white', 
        padding: '16px 20px', 
        borderBottom: '1px solid #ddd',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center'
      }}>
        <div style={{ fontSize: '20px', fontWeight: 'bold', color: '#333' }}>
          👤 Edit Profile
        </div>
        <div style={{ display: 'flex', gap: '10px' }}>
          <button
            onClick={() => router.push("/user/dashboard")}
            style={{
              padding: '6px 12px',
              background: '#6c757d',
              color: 'white',
              border: 'none',
              borderRadius: '4px',
              cursor: 'pointer'
            }}
          >
            Kembali
          </button>
          <button
            onClick={handleLogout}
            style={{
              padding: '6px 12px',
              background: '#dc3545',
              color: 'white',
              border: 'none',
              borderRadius: '4px',
              cursor: 'pointer'
            }}
          >
            Logout
          </button>
        </div>
      </div>

      <div style={{ maxWidth: '500px', margin: '30px auto', padding: '0 20px' }}>
        <div style={{ 
          background: 'white', 
          padding: '30px', 
          borderRadius: '8px',
          boxShadow: '0 2px 10px rgba(0,0,0,0.1)'
        }}>
          <h2 style={{ marginBottom: '20px', color: '#333' }}>Edit Profile</h2>
          
          {message && (
            <div style={{ 
              padding: '10px', 
              background: '#d4edda', 
              color: '#155724',
              borderRadius: '4px',
              marginBottom: '20px'
            }}>
              ✅ {message}
            </div>
          )}
          
          {error && (
            <div style={{ 
              padding: '10px', 
              background: '#f8d7da', 
              color: '#721c24',
              borderRadius: '4px',
              marginBottom: '20px'
            }}>
              ❌ {error}
            </div>
          )}

          <form onSubmit={handleSubmit}>
            <div style={{ marginBottom: '16px' }}>
              <label style={{ display: 'block', marginBottom: '6px', fontWeight: '500' }}>Nama</label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                style={{
                  width: '100%',
                  padding: '10px',
                  border: '1px solid #ddd',
                  borderRadius: '4px'
                }}
              />
            </div>

            <div style={{ marginBottom: '16px' }}>
              <label style={{ display: 'block', marginBottom: '6px', fontWeight: '500' }}>Email</label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                style={{
                  width: '100%',
                  padding: '10px',
                  border: '1px solid #ddd',
                  borderRadius: '4px'
                }}
              />
            </div>

            <div style={{ marginTop: '30px', borderTop: '1px solid #eee', paddingTop: '20px' }}>
              <h3 style={{ marginBottom: '16px', color: '#666' }}>Ganti Password</h3>
              
              <div style={{ marginBottom: '16px' }}>
                <label style={{ display: 'block', marginBottom: '6px', fontWeight: '500' }}>Password Saat Ini</label>
                <input
                  type="password"
                  name="currentPassword"
                  value={formData.currentPassword}
                  onChange={handleChange}
                  placeholder="Kosongkan jika tidak ingin ganti password"
                  style={{
                    width: '100%',
                    padding: '10px',
                    border: '1px solid #ddd',
                    borderRadius: '4px'
                  }}
                />
              </div>

              <div style={{ marginBottom: '16px' }}>
                <label style={{ display: 'block', marginBottom: '6px', fontWeight: '500' }}>Password Baru</label>
                <input
                  type="password"
                  name="newPassword"
                  value={formData.newPassword}
                  onChange={handleChange}
                  placeholder="Minimal 6 karakter"
                  style={{
                    width: '100%',
                    padding: '10px',
                    border: '1px solid #ddd',
                    borderRadius: '4px'
                  }}
                />
              </div>

              <div style={{ marginBottom: '24px' }}>
                <label style={{ display: 'block', marginBottom: '6px', fontWeight: '500' }}>Konfirmasi Password Baru</label>
                <input
                  type="password"
                  name="confirmPassword"
                  value={formData.confirmPassword}
                  onChange={handleChange}
                  placeholder="Ulangi password baru"
                  style={{
                    width: '100%',
                    padding: '10px',
                    border: '1px solid #ddd',
                    borderRadius: '4px'
                  }}
                />
              </div>
            </div>

            <button
              type="submit"
              style={{
                width: '100%',
                padding: '12px',
                background: '#007bff',
                color: 'white',
                border: 'none',
                borderRadius: '4px',
                cursor: 'pointer',
                fontWeight: 'bold'
              }}
            >
              Simpan Perubahan
            </button>
          </form>

          <div style={{ 
            marginTop: '30px', 
            padding: '15px', 
            background: '#f8f9fa', 
            borderRadius: '6px',
            fontSize: '14px',
            color: '#666'
          }}>
            <strong>Note:</strong>
            <ul style={{ margin: '10px 0 0 20px' }}>
              <li>User default (admin@example.com, user@example.com) tidak bisa diubah</li>
              <li>Email yang sudah digunakan user lain tidak bisa dipakai</li>
              <li>Password minimal 6 karakter</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}