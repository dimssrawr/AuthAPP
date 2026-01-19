// pages/admin/migrations.js
import { useState, useEffect } from "react";
import { useRouter } from "next/router";

export default function MigrationsPage() {
  const [user, setUser] = useState(null);
  const [migrations, setMigrations] = useState([]);
  const router = useRouter();

  useEffect(() => {
    const userData = localStorage.getItem("currentUser");
    
    if (!userData) {
      router.push("/login");
      return;
    }
    
    const parsedUser = JSON.parse(userData);
    
    if (parsedUser.role !== "admin") {
      router.push("/user/dashboard");
      return;
    }
    
    setUser(parsedUser);
    
    // Load migrations
    const migrationsRun = JSON.parse(localStorage.getItem('migrations_run') || '[]');
    setMigrations(migrationsRun);
  }, [router]);

  const handleRunMigration = () => {
    // Simulate running new migration
    const migrationsRun = JSON.parse(localStorage.getItem('migrations_run') || '[]');
    const newMigration = `004_${Date.now()}_custom_migration`;
    
    migrationsRun.push(newMigration);
    localStorage.setItem('migrations_run', JSON.stringify(migrationsRun));
    setMigrations([...migrationsRun]);
    
    alert(`Migration ${newMigration} executed!`);
  };

  const handleResetMigrations = () => {
    if (window.confirm("Reset semua migrations? Data akan tetap ada.")) {
      localStorage.setItem('migrations_run', JSON.stringify([]));
      setMigrations([]);
      alert("Migrations reset!");
    }
  };

  if (!user) {
    return <div>Loading...</div>;
  }

  return (
    <div style={{ minHeight: '100vh', background: '#f0f2f5' }}>
      <div style={{
        background: '#1a237e',
        color: 'white',
        padding: '16px 20px',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <div style={{ fontSize: '20px', fontWeight: 'bold' }}>
            🗃️ Database Migrations
          </div>
          <div style={{ 
            fontSize: '12px', 
            background: '#4caf50', 
            padding: '2px 8px', 
            borderRadius: '10px' 
          }}>
            ADMIN
          </div>
        </div>
        
        <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
          <button
            onClick={() => router.push("/admin/dashboard")}
            style={{
              padding: '6px 12px',
              background: '#2196f3',
              color: 'white',
              border: 'none',
              borderRadius: '4px',
              fontSize: '12px',
              cursor: 'pointer'
            }}
          >
            Dashboard
          </button>
        </div>
      </div>

      <div style={{ maxWidth: '800px', margin: '30px auto', padding: '0 20px' }}>
        <div style={{ 
          background: 'white', 
          padding: '30px', 
          borderRadius: '8px',
          boxShadow: '0 2px 10px rgba(0,0,0,0.1)'
        }}>
          <h2 style={{ color: '#333', marginBottom: '20px' }}>Database Migrations</h2>
          <p style={{ color: '#666', marginBottom: '30px' }}>
            Sistem migration untuk localStorage. Migration berjalan otomatis saat aplikasi dimulai.
          </p>
          
          <div style={{ marginBottom: '30px' }}>
            <h3 style={{ marginBottom: '15px', color: '#555' }}>Migration Status</h3>
            <div style={{ 
              padding: '15px', 
              background: migrations.length > 0 ? '#e8f5e9' : '#fff3e0',
              borderRadius: '6px'
            }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div>
                  <strong>Total Migrations:</strong> {migrations.length}
                </div>
                <div style={{ 
                  padding: '4px 8px', 
                  background: migrations.length > 0 ? '#4caf50' : '#ff9800',
                  color: 'white',
                  borderRadius: '12px',
                  fontSize: '12px'
                }}>
                  {migrations.length > 0 ? 'UP TO DATE' : 'PENDING'}
                </div>
              </div>
            </div>
          </div>
          
          <div style={{ marginBottom: '30px' }}>
            <h3 style={{ marginBottom: '15px', color: '#555' }}>Migration History</h3>
            {migrations.length === 0 ? (
              <div style={{ 
                padding: '20px', 
                textAlign: 'center', 
                color: '#666',
                background: '#f5f5f5',
                borderRadius: '6px'
              }}>
                No migrations have been run yet.
              </div>
            ) : (
              <div style={{ 
                background: '#f8f9fa', 
                borderRadius: '6px',
                overflow: 'hidden'
              }}>
                <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                  <thead>
                    <tr style={{ background: '#e9ecef' }}>
                      <th style={{ padding: '12px', textAlign: 'left', borderBottom: '1px solid #dee2e6' }}>#</th>
                      <th style={{ padding: '12px', textAlign: 'left', borderBottom: '1px solid #dee2e6' }}>Migration Name</th>
                      <th style={{ padding: '12px', textAlign: 'left', borderBottom: '1px solid #dee2e6' }}>Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {migrations.map((migration, index) => (
                      <tr key={migration} style={{ borderBottom: '1px solid #dee2e6' }}>
                        <td style={{ padding: '12px' }}>{index + 1}</td>
                        <td style={{ padding: '12px', fontFamily: 'monospace' }}>{migration}</td>
                        <td style={{ padding: '12px' }}>
                          <span style={{ 
                            padding: '4px 8px', 
                            background: '#4caf50', 
                            color: 'white',
                            borderRadius: '12px',
                            fontSize: '11px'
                          }}>
                            EXECUTED
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
          
          <div style={{ borderTop: '1px solid #eee', paddingTop: '20px' }}>
            <h3 style={{ marginBottom: '15px', color: '#555' }}>Migration Actions</h3>
            <div style={{ display: 'flex', gap: '10px' }}>
              <button
                onClick={handleRunMigration}
                style={{
                  padding: '10px 20px',
                  background: '#4caf50',
                  color: 'white',
                  border: 'none',
                  borderRadius: '4px',
                  cursor: 'pointer'
                }}
              >
                🚀 Run Test Migration
              </button>
              <button
                onClick={handleResetMigrations}
                style={{
                  padding: '10px 20px',
                  background: '#ff9800',
                  color: 'white',
                  border: 'none',
                  borderRadius: '4px',
                  cursor: 'pointer'
                }}
              >
                🔄 Reset Migrations
              </button>
            </div>
          </div>
          
          <div style={{ 
            marginTop: '30px', 
            padding: '15px', 
            background: '#e3f2fd', 
            borderRadius: '6px',
            fontSize: '14px',
            color: '#1565c0'
          }}>
            <strong>Note:</strong> Ini adalah simulated migration system untuk localStorage.
            Migration sebenarnya hanya menambahkan timestamp dan struktur data default.
          </div>
        </div>
      </div>
    </div>
  );
}