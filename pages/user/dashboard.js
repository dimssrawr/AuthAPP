import { useState, useEffect } from "react";
import { useRouter } from "next/router";

export default function UserDashboard() {
  const [user, setUser] = useState(null);
  const [products, setProducts] = useState([]);
  const [cart, setCart] = useState([]);
  const [activeTab, setActiveTab] = useState("products");
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [forbiddenMsg, setForbiddenMsg] = useState("");
  const router = useRouter();

  useEffect(() => {
    // CEK JIKA USER COBA AKSES ADMIN PAGE
    const currentPath = window.location.pathname;
    
    if (currentPath.startsWith('/admin')) {
      console.log('⛔ User mencoba akses admin page - FORBIDDEN');
      setForbiddenMsg("⛔ FORBIDDEN: Anda tidak memiliki akses ke halaman Admin!");
      
      // Auto redirect ke user dashboard setelah 5 detik
      setTimeout(() => {
        router.push("/user/dashboard");
      }, 5000);
      return;
    }

    // CEK AUTHENTIKASI NORMAL
    const userData = localStorage.getItem("currentUser");
    
    if (!userData) {
      router.push("/login?unauthorized=true");
      return;
    }
    
    const parsedUser = JSON.parse(userData);
    
    // JIKA USER ADALAH ADMIN DI USER PAGE
    if (parsedUser.role === "admin") {
      console.log('⚠️ Admin di user dashboard, redirect ke admin');
      router.replace("/admin/dashboard");
      return;
    }
    
    setUser(parsedUser);
    
    // Load produk dan cart
    const storedProducts = JSON.parse(localStorage.getItem("products")) || [];
    setProducts(storedProducts);
    
    const storedCart = JSON.parse(localStorage.getItem("cart")) || [];
    setCart(storedCart);
  }, [router]);

  // ========== FORBIDDEN SCREEN UNTUK USER COBA AKSES ADMIN ==========
  if (forbiddenMsg) {
    return (
      <div style={{ 
        minHeight: '100vh', 
        display: 'flex', 
        justifyContent: 'center', 
        alignItems: 'center',
        background: '#000000',
        padding: '20px',
        color: 'white'
      }}>
        <div style={{ 
          textAlign: 'center',
          padding: '40px',
          maxWidth: '600px',
          width: '100%'
        }}>
          <div style={{
            width: '120px',
            height: '120px',
            background: 'rgba(220, 53, 69, 0.1)',
            border: '4px solid #dc3545',
            borderRadius: '50%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            margin: '0 auto 30px',
            fontSize: '60px',
            animation: 'pulse 2s infinite'
          }}>
            ⛔
          </div>
          
          <h1 style={{ 
            fontSize: '36px', 
            fontWeight: 'bold',
            marginBottom: '20px',
            color: '#dc3545',
            textAlign: 'center'
          }}>
            ACCESS FORBIDDEN
          </h1>
          
          <div style={{ 
            fontSize: '20px', 
            marginBottom: '15px',
            color: '#ffffff',
            textAlign: 'center'
          }}>
            {forbiddenMsg}
          </div>
          
          <div style={{ 
            fontSize: '16px', 
            marginBottom: '30px',
            color: '#aaa',
            lineHeight: '1.6',
            textAlign: 'center',
            padding: '0 20px'
          }}>
            Halaman <strong style={{ color: '#dc3545' }}>/admin/dashboard</strong> hanya untuk <strong style={{ color: '#667eea' }}>Administrator</strong>.
          </div>
          
          <div style={{ 
            padding: '20px', 
            background: 'rgba(220, 53, 69, 0.1)', 
            borderRadius: '10px',
            border: '2px solid rgba(220, 53, 69, 0.3)',
            marginBottom: '30px'
          }}>
            <div style={{ 
              fontSize: '18px', 
              color: '#ffc107',
              marginBottom: '10px',
              fontWeight: 'bold'
            }}>
              ⏳ Redirect ke User Dashboard: <span id="countdown">5</span> detik
            </div>
            <div style={{ 
              width: '100%', 
              height: '8px', 
              background: 'rgba(255,255,255,0.1)',
              borderRadius: '4px',
              overflow: 'hidden'
            }}>
              <div style={{
                width: '100%',
                height: '100%',
                background: 'linear-gradient(90deg, #dc3545, #ff6b6b)',
                animation: 'shrink 5s linear forwards'
              }}></div>
            </div>
          </div>
          
          <button
            onClick={() => router.push("/user/dashboard")}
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
              width: '100%'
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
            @keyframes shrink {
              0% { width: 100%; }
              100% { width: 0%; }
            }
          `}</style>
        </div>
      </div>
    );
  }

  if (!user) {
    return (
      <div style={{ 
        display: 'flex', 
        justifyContent: 'center', 
        alignItems: 'center', 
        height: '100vh',
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)'
      }}>
        <div style={{ 
          fontSize: '18px', 
          color: 'white',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '20px'
        }}>
          <div style={{ fontSize: '48px' }}>🔄</div>
          <div>Loading...</div>
        </div>
      </div>
    );
  }

  const handleLogout = () => {
    localStorage.removeItem("currentUser");
    document.cookie = 'auth-token=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;';
    document.cookie = 'user-role=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;';
    document.cookie = 'user-name=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;';
    document.cookie = 'user-email=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;';
    router.push("/login");
  };

  const addToCart = (product) => {
    const existingItem = cart.find(item => item.id === product.id);
    
    if (existingItem) {
      const updatedCart = cart.map(item =>
        item.id === product.id 
          ? { ...item, quantity: item.quantity + 1 }
          : item
      );
      setCart(updatedCart);
      localStorage.setItem("cart", JSON.stringify(updatedCart));
    } else {
      const updatedCart = [...cart, { ...product, quantity: 1 }];
      setCart(updatedCart);
      localStorage.setItem("cart", JSON.stringify(updatedCart));
    }
    
    alert(`${product.title} ditambahkan ke keranjang!`);
  };

  const removeFromCart = (id) => {
    const updatedCart = cart.filter(item => item.id !== id);
    setCart(updatedCart);
    localStorage.setItem("cart", JSON.stringify(updatedCart));
  };

  const updateQuantity = (id, newQuantity) => {
    if (newQuantity < 1) {
      removeFromCart(id);
      return;
    }
    
    const updatedCart = cart.map(item =>
      item.id === id 
        ? { ...item, quantity: newQuantity }
        : item
    );
    setCart(updatedCart);
    localStorage.setItem("cart", JSON.stringify(updatedCart));
  };

  const calculateTotal = () => {
    return cart.reduce((total, item) => total + (item.price * item.quantity), 0);
  };

  return (
    <div style={{ minHeight: '100vh', background: '#f8f9fa' }}>
      {/* HEADER */}
      <div style={{
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        color: 'white',
        padding: '16px 20px',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        boxShadow: '0 2px 10px rgba(0,0,0,0.2)'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <div style={{ fontSize: '20px', fontWeight: 'bold' }}>
            👟 Toko Sepatu D!MS
          </div>
          <div style={{ 
            fontSize: '12px', 
            background: '#28a745', 
            padding: '2px 8px', 
            borderRadius: '10px',
            fontWeight: 'bold'
          }}>
            CUSTOMER
          </div>
        </div>
        
        <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
          <div style={{ fontSize: '14px' }}>
            Halo, <strong>{user.name}</strong>!
          </div>
          <button
            onClick={() => {
              // Testing: user coba akses admin page
              router.push("/admin/dashboard");
            }}
            style={{
              padding: '6px 12px',
              background: '#dc3545',
              color: 'white',
              border: 'none',
              borderRadius: '4px',
              fontSize: '12px',
              cursor: 'pointer',
              fontWeight: '500'
            }}
          >
            ⛔ Test Akses Admin
          </button>
          <button
            onClick={handleLogout}
            style={{
              padding: '6px 12px',
              background: '#f44336',
              color: 'white',
              border: 'none',
              borderRadius: '4px',
              fontSize: '12px',
              cursor: 'pointer',
              fontWeight: '500'
            }}
          >
            🚪 Logout
          </button>
        </div>
      </div>

      {/* MENU */}
      <div style={{ 
        maxWidth: '1200px', 
        margin: '20px auto', 
        padding: '0 20px' 
      }}>
        <div style={{ 
          display: 'flex', 
          gap: '10px', 
          marginBottom: '24px',
          background: 'white',
          padding: '12px',
          borderRadius: '6px',
          boxShadow: '0 1px 3px rgba(0,0,0,0.1)'
        }}>
          <button
            onClick={() => setActiveTab("products")}
            style={{
              padding: '10px 20px',
              background: activeTab === "products" ? '#667eea' : '#f8f9fa',
              color: activeTab === "products" ? 'white' : '#333',
              border: 'none',
              borderRadius: '4px',
              cursor: 'pointer',
              fontWeight: '500'
            }}
          >
            👟 Belanja Sepatu
          </button>
          
          <button
            onClick={() => setActiveTab("cart")}
            style={{
              padding: '10px 20px',
              background: activeTab === "cart" ? '#667eea' : '#f8f9fa',
              color: activeTab === "cart" ? 'white' : '#333',
              border: 'none',
              borderRadius: '4px',
              cursor: 'pointer',
              fontWeight: '500',
              display: 'flex',
              alignItems: 'center',
              gap: '5px'
            }}
          >
            🛒 Keranjang 
            {cart.length > 0 && (
              <span style={{
                background: '#dc3545',
                color: 'white',
                borderRadius: '50%',
                width: '20px',
                height: '20px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '12px'
              }}>
                {cart.length}
              </span>
            )}
          </button>
        </div>

        {/* PRODUCTS PAGE */}
        {activeTab === "products" && (
          <div>
            <h2 style={{ fontSize: '20px', fontWeight: 'bold', marginBottom: '16px', color: '#333' }}>
              👟 Katalog Sepatu
            </h2>
            
            {products.length === 0 ? (
              <div style={{ textAlign: 'center', color: '#666', padding: '40px', background: 'white', borderRadius: '8px' }}>
                <div style={{ fontSize: '48px', marginBottom: '16px' }}>👟</div>
                <div>Belum ada produk sepatu tersedia.</div>
                <div style={{ fontSize: '14px', color: '#888', marginTop: '8px' }}>
                  Admin toko akan menambahkan produk sepatu
                </div>
              </div>
            ) : (
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '20px' }}>
                {products.map(product => (
                  <div key={product.id} style={{ 
                    background: 'white', 
                    borderRadius: '8px', 
                    overflow: 'hidden',
                    border: '1px solid #ddd',
                    boxShadow: '0 2px 5px rgba(0,0,0,0.05)'
                  }}>
                    <div style={{ 
                      height: '180px', 
                      backgroundImage: `url(${product.image})`,
                      backgroundSize: 'cover',
                      backgroundPosition: 'center'
                    }}></div>
                    
                    <div style={{ padding: '16px' }}>
                      <div style={{ fontSize: '18px', fontWeight: 'bold', marginBottom: '8px', color: '#333' }}>
                        {product.title}
                      </div>
                      
                      <div style={{ fontSize: '16px', fontWeight: 'bold', color: '#1a237e', marginBottom: '8px' }}>
                        Rp {product.price.toLocaleString()}
                      </div>
                      
                      <div style={{ fontSize: '14px', color: '#666', marginBottom: '8px' }}>
                        {product.description.substring(0, 80)}...
                      </div>
                      
                      <div style={{ fontSize: '13px', color: '#555', marginBottom: '12px' }}>
                        <div>Brand: {product.brand} | Size: {product.size}</div>
                        <div>Stok: {product.stock} | Rating: {product.rating} ⭐</div>
                      </div>
                      
                      <div style={{ display: 'flex', gap: '10px' }}>
                        <button
                          onClick={() => setSelectedProduct(product)}
                          style={{
                            flex: 1,
                            padding: '8px',
                            background: '#6c757d',
                            color: 'white',
                            border: 'none',
                            borderRadius: '4px',
                            cursor: 'pointer',
                            fontSize: '13px'
                          }}
                        >
                          👁️ Detail
                        </button>
                        <button
                          onClick={() => addToCart(product)}
                          disabled={product.stock === 0}
                          style={{
                            flex: 1,
                            padding: '8px',
                            background: product.stock > 0 ? '#28a745' : '#6c757d',
                            color: 'white',
                            border: 'none',
                            borderRadius: '4px',
                            cursor: product.stock > 0 ? 'pointer' : 'not-allowed',
                            fontSize: '13px'
                          }}
                        >
                          {product.stock > 0 ? '🛒 Beli' : 'Habis'}
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* CART PAGE */}
        {activeTab === "cart" && (
          <div style={{ background: 'white', padding: '25px', borderRadius: '8px', boxShadow: '0 2px 5px rgba(0,0,0,0.05)' }}>
            <h2 style={{ fontSize: '20px', fontWeight: 'bold', marginBottom: '20px', color: '#333' }}>
              🛒 Keranjang Belanja
            </h2>
            
            {cart.length === 0 ? (
              <div style={{ textAlign: 'center', color: '#666', padding: '40px' }}>
                <div style={{ fontSize: '48px', marginBottom: '16px' }}>🛒</div>
                <div>Keranjang belanja Anda kosong.</div>
                <button
                  onClick={() => setActiveTab("products")}
                  style={{
                    marginTop: '16px',
                    padding: '10px 20px',
                    background: '#667eea',
                    color: 'white',
                    border: 'none',
                    borderRadius: '4px',
                    cursor: 'pointer'
                  }}
                >
                  👟 Mulai Belanja
                </button>
              </div>
            ) : (
              <div>
                <div style={{ marginBottom: '20px' }}>
                  {cart.map(item => (
                    <div key={item.id} style={{ 
                      display: 'flex', 
                      alignItems: 'center', 
                      padding: '15px', 
                      borderBottom: '1px solid #eee',
                      gap: '15px'
                    }}>
                      <div style={{ 
                        width: '80px', 
                        height: '80px', 
                        backgroundImage: `url(${item.image})`,
                        backgroundSize: 'cover',
                        backgroundPosition: 'center',
                        borderRadius: '4px'
                      }}></div>
                      
                      <div style={{ flex: 1 }}>
                        <div style={{ fontWeight: 'bold', marginBottom: '5px' }}>{item.title}</div>
                        <div style={{ fontSize: '14px', color: '#666' }}>Size: {item.size}</div>
                      </div>
                      
                      <div style={{ textAlign: 'center' }}>
                        <div style={{ fontSize: '18px', fontWeight: 'bold', color: '#1a237e' }}>
                          Rp {item.price.toLocaleString()}
                        </div>
                      </div>
                      
                      <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                        <button
                          onClick={() => updateQuantity(item.id, item.quantity - 1)}
                          style={{
                            width: '30px',
                            height: '30px',
                            background: '#6c757d',
                            color: 'white',
                            border: 'none',
                            borderRadius: '4px',
                            cursor: 'pointer',
                            fontSize: '16px'
                          }}
                        >
                          -
                        </button>
                        <div style={{ fontSize: '16px', fontWeight: 'bold', minWidth: '30px', textAlign: 'center' }}>
                          {item.quantity}
                        </div>
                        <button
                          onClick={() => updateQuantity(item.id, item.quantity + 1)}
                          style={{
                            width: '30px',
                            height: '30px',
                            background: '#28a745',
                            color: 'white',
                            border: 'none',
                            borderRadius: '4px',
                            cursor: 'pointer',
                            fontSize: '16px'
                          }}
                        >
                          +
                        </button>
                      </div>
                      
                      <div style={{ textAlign: 'right', minWidth: '100px' }}>
                        <div style={{ fontSize: '16px', fontWeight: 'bold' }}>
                          Rp {(item.price * item.quantity).toLocaleString()}
                        </div>
                      </div>
                      
                      <button
                        onClick={() => removeFromCart(item.id)}
                        style={{
                          padding: '5px 10px',
                          background: '#dc3545',
                          color: 'white',
                          border: 'none',
                          borderRadius: '4px',
                          cursor: 'pointer',
                          fontSize: '12px'
                        }}
                      >
                        Hapus
                      </button>
                    </div>
                  ))}
                </div>
                
                <div style={{ 
                  padding: '20px', 
                  background: '#f8f9fa', 
                  borderRadius: '8px',
                  marginTop: '20px'
                }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '15px' }}>
                    <div style={{ fontSize: '16px', fontWeight: 'bold' }}>Total Harga:</div>
                    <div style={{ fontSize: '24px', fontWeight: 'bold', color: '#1a237e' }}>
                      Rp {calculateTotal().toLocaleString()}
                    </div>
                  </div>
                  
                  <div style={{ display: 'flex', gap: '10px', justifyContent: 'flex-end' }}>
                    <button
                      onClick={() => setActiveTab("products")}
                      style={{
                        padding: '12px 24px',
                        background: '#6c757d',
                        color: 'white',
                        border: 'none',
                        borderRadius: '6px',
                        cursor: 'pointer',
                        fontWeight: '500'
                      }}
                    >
                      Lanjut Belanja
                    </button>
                    <button
                      onClick={() => {
                        if (window.confirm(`Yakin checkout dengan total Rp ${calculateTotal().toLocaleString()}?`)) {
                          alert('Checkout berhasil! Terima kasih telah berbelanja.');
                          setCart([]);
                          localStorage.removeItem("cart");
                        }
                      }}
                      style={{
                        padding: '12px 24px',
                        background: '#28a745',
                        color: 'white',
                        border: 'none',
                        borderRadius: '6px',
                        cursor: 'pointer',
                        fontWeight: 'bold'
                      }}
                    >
                      💳 Checkout Sekarang
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        )}
      </div>

      {/* MODAL PRODUCT DETAIL */}
      {selectedProduct && (
        <div style={{ 
          position: 'fixed', 
          top: 0, 
          left: 0, 
          right: 0, 
          bottom: 0, 
          background: 'rgba(0,0,0,0.5)', 
          display: 'flex', 
          alignItems: 'center', 
          justifyContent: 'center',
          padding: '20px',
          zIndex: 1000
        }}>
          <div style={{ 
            background: 'white', 
            padding: '24px', 
            borderRadius: '8px',
            width: '100%',
            maxWidth: '500px',
            maxHeight: '80vh',
            overflowY: 'auto'
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
              <h3 style={{ fontSize: '18px', fontWeight: 'bold' }}>👟 Detail Sepatu</h3>
              <button
                onClick={() => setSelectedProduct(null)}
                style={{
                  background: 'none',
                  border: 'none',
                  fontSize: '24px',
                  cursor: 'pointer',
                  color: '#666'
                }}
              >
                ×
              </button>
            </div>
            
            <div style={{ 
              height: '200px', 
              backgroundImage: `url(${selectedProduct.image})`,
              backgroundSize: 'cover',
              backgroundPosition: 'center',
              borderRadius: '8px',
              marginBottom: '20px'
            }}></div>
            
            <div style={{ marginBottom: '15px' }}>
              <div style={{ fontSize: '20px', fontWeight: 'bold', color: '#333' }}>
                {selectedProduct.title}
              </div>
              <div style={{ fontSize: '24px', fontWeight: 'bold', color: '#1a237e', marginTop: '5px' }}>
                Rp {selectedProduct.price.toLocaleString()}
              </div>
            </div>
            
            <div style={{ marginBottom: '15px' }}>
              <div style={{ fontWeight: '600', color: '#555', marginBottom: '5px' }}>Spesifikasi:</div>
              <div style={{ fontSize: '14px', color: '#666' }}>
                Brand: {selectedProduct.brand}<br />
                Size: {selectedProduct.size}<br />
                Stok: {selectedProduct.stock} pasang<br />
                Rating: {selectedProduct.rating} ⭐ ({selectedProduct.reviews} reviews)
              </div>
            </div>
            
            <div style={{ marginBottom: '20px' }}>
              <div style={{ fontWeight: '600', color: '#555', marginBottom: '5px' }}>Deskripsi:</div>
              <div style={{ fontSize: '14px', color: '#666' }}>
                {selectedProduct.description}
              </div>
            </div>
            
            <div style={{ display: 'flex', gap: '10px', marginTop: '20px' }}>
              <button
                onClick={() => {
                  setSelectedProduct(null);
                  setActiveTab("cart");
                  addToCart(selectedProduct);
                }}
                disabled={selectedProduct.stock === 0}
                style={{
                  flex: 1,
                  padding: '12px',
                  background: selectedProduct.stock > 0 ? '#28a745' : '#6c757d',
                  color: 'white',
                  border: 'none',
                  borderRadius: '6px',
                  cursor: selectedProduct.stock > 0 ? 'pointer' : 'not-allowed',
                  fontWeight: 'bold'
                }}
              >
                {selectedProduct.stock > 0 ? '🛒 Tambah ke Keranjang' : 'Stok Habis'}
              </button>
              <button
                onClick={() => setSelectedProduct(null)}
                style={{
                  padding: '12px 20px',
                  background: '#6c757d',
                  color: 'white',
                  border: 'none',
                  borderRadius: '6px',
                  cursor: 'pointer'
                }}
              >
                Tutup
              </button>
            </div>
          </div>
        </div>
      )}

      {/* INFO TESTING */}
      <div style={{ 
        textAlign: 'center', 
        padding: '20px', 
        color: '#666',
        fontSize: '14px',
        marginTop: '40px',
        background: 'white',
        borderTop: '1px solid #ddd'
      }}>
        <div><strong>URL:</strong> /user/dashboard • <strong>Role:</strong> Customer</div>
        <div style={{ fontSize: '12px', marginTop: '5px', color: '#888' }}>
          ⛔ Klik tombol "Test Akses Admin" untuk melihat forbidden message
        </div>
      </div>
    </div>
  );
}