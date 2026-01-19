import { useState, useEffect } from "react";
import { useRouter } from "next/router";

export default function AdminDashboard() {
  const [user, setUser] = useState(null);
  const [products, setProducts] = useState([]);
  const [activeTab, setActiveTab] = useState("dashboard");
  const [newProduct, setNewProduct] = useState({ 
    title: "", 
    price: "", 
    description: "",
    image: "",
    category: "Sepatu",
    brand: "",
    size: "40",
    stock: "10"
  });
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [forbiddenMsg, setForbiddenMsg] = useState("");
  const [unauthorizedMsg, setUnauthorizedMsg] = useState("");
  const [editMode, setEditMode] = useState(false);
  const [productToEdit, setProductToEdit] = useState(null);
  const router = useRouter();

  const sampleProducts = [
    {
      id: 1,
      title: "Nike Air Max 270",
      price: 1250000,
      description: "Sepatu lari premium dengan teknologi Air Max",
      image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&h=300&fit=crop",
      category: "Running",
      brand: "Nike",
      size: "42",
      stock: 15,
      seller: "Admin Toko",
      rating: 4.5,
      reviews: 12,
      comments: [
        { user: "John Doe", text: "Sangat nyaman untuk lari pagi!", rating: 5, date: "2024-03-15" },
        { user: "Sarah Smith", text: "Kualitas bahan bagus", rating: 4, date: "2024-03-14" }
      ]
    },
    {
      id: 2,
      title: "Adidas Ultraboost 22",
      price: 1950000,
      description: "Sepatu dengan teknologi boost terbaru",
      image: "https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=400&h=300&fit=crop",
      category: "Running",
      brand: "Adidas",
      size: "41",
      stock: 8,
      seller: "Admin Toko",
      rating: 4.8,
      reviews: 8,
      comments: [
        { user: "Tech Enthusiast", text: "Bantalan sangat empuk!", rating: 5, date: "2024-03-13" }
      ]
    }
  ];

  useEffect(() => {
    // CEK JIKA ADMIN COBA AKSES USER PAGE
    const currentPath = window.location.pathname;
    
    if (currentPath.startsWith('/user')) {
      console.log('⚠️ Admin mencoba akses user page, redirect ke admin dashboard');
      router.replace('/admin/dashboard');
      return;
    }

    // CEK QUERY PARAMETER
    if (typeof window !== 'undefined') {
      const urlParams = new URLSearchParams(window.location.search);
      const unauthorized = urlParams.get('unauthorized');
      const forbidden = urlParams.get('forbidden');
      
      if (unauthorized === 'true') {
        setUnauthorizedMsg("⚠️ Anda harus login terlebih dahulu!");
      }
      
      if (forbidden === 'true') {
        setForbiddenMsg("⛔ Akses ditolak! Hanya admin yang boleh mengakses halaman ini.");
      }
    }

    // CEK AUTHENTIKASI
    const userData = localStorage.getItem("currentUser");
    
    if (!userData) {
      return;
    }
    
    const parsedUser = JSON.parse(userData);
    
    // CEK ROLE - JIKA USER BIASA AKSES ADMIN PAGE
    if (parsedUser.role !== "admin") {
      setForbiddenMsg("⛔ FORBIDDEN: Anda tidak memiliki akses ke halaman Admin!");
      
      // Auto redirect ke user dashboard setelah 5 detik
      setTimeout(() => {
        router.push("/user/dashboard");
      }, 5000);
      
      return;
    }
    
    setUser(parsedUser);
    
    // LOAD PRODUK HANYA UNTUK ADMIN
    const storedProducts = JSON.parse(localStorage.getItem("products")) || sampleProducts;
    setProducts(storedProducts);
  }, [router]);

  // ========== UNAUTHORIZED SCREEN ==========
  if (unauthorizedMsg) {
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
          maxWidth: '500px',
          width: '100%'
        }}>
          <div style={{ 
            width: '80px', 
            height: '80px', 
            background: 'rgba(255, 68, 68, 0.2)',
            border: '2px solid #ff4444',
            borderRadius: '50%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            margin: '0 auto 25px',
            fontSize: '40px'
          }}>
            🔒
          </div>
          
          <h1 style={{ 
            fontSize: '28px', 
            fontWeight: 'bold', 
            marginBottom: '16px',
            color: '#ff6b6b'
          }}>
            UNAUTHORIZED ACCESS
          </h1>
          
          <div style={{ 
            fontSize: '18px', 
            marginBottom: '12px',
            color: '#ffffff'
          }}>
            ⚠️ {unauthorizedMsg}
          </div>
          
          <div style={{ 
            fontSize: '14px', 
            marginBottom: '30px',
            color: '#aaa',
            lineHeight: '1.6'
          }}>
            Anda harus login terlebih dahulu untuk mengakses Admin Dashboard.
          </div>
          
          <button
            onClick={() => router.push("/login")}
            style={{
              padding: '15px 30px',
              background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
              color: 'white',
              border: 'none',
              borderRadius: '8px',
              fontSize: '16px',
              fontWeight: '600',
              cursor: 'pointer',
              width: '100%',
              transition: 'all 0.3s'
            }}
            onMouseOver={(e) => e.target.style.transform = 'scale(1.02)'}
            onMouseOut={(e) => e.target.style.transform = 'scale(1)'}
          >
            🔐 Login Sekarang
          </button>
        </div>
      </div>
    );
  }

  // ========== FORBIDDEN SCREEN ==========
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
              ⏳ Auto redirect dalam: <span id="countdown">5</span> detik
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
              padding: '16px 32px',
              background: 'linear-gradient(135deg, #28a745 0%, #2E7D32 100%)',
              color: 'white',
              border: 'none',
              borderRadius: '8px',
              fontSize: '16px',
              fontWeight: 'bold',
              cursor: 'pointer',
              transition: 'all 0.3s',
              width: '100%'
            }}
            onMouseOver={(e) => e.target.style.transform = 'scale(1.05)'}
            onMouseOut={(e) => e.target.style.transform = 'scale(1)'}
          >
            👤 Ke User Dashboard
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
          
          <script dangerouslySetInnerHTML={{
            __html: `
              let seconds = 5;
              const countdownElement = document.getElementById('countdown');
              const countdownInterval = setInterval(() => {
                seconds--;
                if (countdownElement) {
                  countdownElement.textContent = seconds;
                }
                if (seconds <= 0) {
                  clearInterval(countdownInterval);
                }
              }, 1000);
            `
          }} />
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
        background: '#000000',
        color: 'white'
      }}>
        <div style={{ 
          textAlign: 'center',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '20px'
        }}>
          <div style={{ 
            width: '60px', 
            height: '60px', 
            border: '4px solid rgba(255,255,255,0.1)',
            borderTopColor: '#667eea',
            borderRadius: '50%',
            animation: 'spin 1s linear infinite'
          }}></div>
          
          <div style={{ fontSize: '20px', fontWeight: 'bold' }}>
            Checking Admin Authorization...
          </div>
          
          <style jsx>{`
            @keyframes spin {
              0% { transform: rotate(0deg); }
              100% { transform: rotate(360deg); }
            }
          `}</style>
        </div>
      </div>
    );
  }

  const handleLogout = () => {
    document.cookie = 'auth-token=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;';
    document.cookie = 'user-role=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;';
    document.cookie = 'user-name=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;';
    document.cookie = 'user-email=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;';
    localStorage.removeItem("currentUser");
    localStorage.removeItem("auth-token");
    router.push("/login");
  };

  const addProduct = () => {
    if (!newProduct.title || !newProduct.price) {
      alert("Nama produk dan harga harus diisi!");
      return;
    }
    
    const productImage = newProduct.image || "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&h=300&fit=crop";
    
    const product = {
      id: Date.now(),
      title: newProduct.title,
      price: parseInt(newProduct.price),
      description: newProduct.description,
      image: productImage,
      category: newProduct.category,
      brand: newProduct.brand,
      size: newProduct.size,
      stock: parseInt(newProduct.stock),
      seller: user?.name || "Admin Toko",
      rating: 0,
      reviews: 0,
      comments: [],
      date: new Date().toLocaleDateString('id-ID')
    };
    
    const updatedProducts = [product, ...products];
    setProducts(updatedProducts);
    localStorage.setItem("products", JSON.stringify(updatedProducts));
    
    setNewProduct({ 
      title: "", price: "", description: "", image: "",
      category: "Sepatu", brand: "", size: "40", stock: "10"
    });
    alert("Produk sepatu berhasil ditambahkan!");
    setActiveTab("products");
  };

  const updateProduct = () => {
    if (!productToEdit) return;
    
    const updatedProducts = products.map(p => 
      p.id === productToEdit.id ? productToEdit : p
    );
    
    setProducts(updatedProducts);
    localStorage.setItem("products", JSON.stringify(updatedProducts));
    setEditMode(false);
    setProductToEdit(null);
    alert("Produk berhasil diupdate!");
  };

  const deleteProduct = (id) => {
    if (window.confirm("Yakin hapus produk sepatu ini?")) {
      const updatedProducts = products.filter(p => p.id !== id);
      setProducts(updatedProducts);
      localStorage.setItem("products", JSON.stringify(updatedProducts));
      alert("Produk sepatu berhasil dihapus!");
    }
  };

  const startEditProduct = (product) => {
    setProductToEdit({...product});
    setEditMode(true);
    setActiveTab("add");
  };

  return (
    <div style={{ minHeight: '100vh', background: '#f0f2f5' }}>
      {/* HEADER */}
      <div style={{
        background: '#1a237e',
        color: 'white',
        padding: '16px 20px',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        boxShadow: '0 2px 10px rgba(0,0,0,0.2)'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <div style={{ fontSize: '20px', fontWeight: 'bold' }}>
            👟 Admin Toko Sepatu D!MS
          </div>
          <div style={{ 
            fontSize: '12px', 
            background: '#4caf50', 
            padding: '2px 8px', 
            borderRadius: '10px',
            fontWeight: 'bold'
          }}>
            ADMIN ACCESS
          </div>
        </div>
        
        <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
          <div style={{ fontSize: '14px' }}>
            <strong>{user.name}</strong> ({user.email})
          </div>
          <button
            onClick={() => {
              // Testing: admin coba akses user page
              router.push("/user/dashboard");
            }}
            style={{
              padding: '6px 12px',
              background: '#ff9800',
              color: 'white',
              border: 'none',
              borderRadius: '4px',
              fontSize: '12px',
              cursor: 'pointer',
              fontWeight: '500'
            }}
          >
            ⚠️ Test Akses User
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
            onClick={() => setActiveTab("dashboard")}
            style={{
              padding: '10px 20px',
              background: activeTab === "dashboard" ? '#1a237e' : '#f8f9fa',
              color: activeTab === "dashboard" ? 'white' : '#333',
              border: 'none',
              borderRadius: '4px',
              cursor: 'pointer',
              fontWeight: '500'
            }}
          >
            📊 Dashboard
          </button>
          
          <button
            onClick={() => setActiveTab("products")}
            style={{
              padding: '10px 20px',
              background: activeTab === "products" ? '#1a237e' : '#f8f9fa',
              color: activeTab === "products" ? 'white' : '#333',
              border: 'none',
              borderRadius: '4px',
              cursor: 'pointer',
              fontWeight: '500'
            }}
          >
            👟 Produk ({products.length})
          </button>
          
          <button
            onClick={() => {
              setActiveTab("add");
              setEditMode(false);
              setProductToEdit(null);
            }}
            style={{
              padding: '10px 20px',
              background: activeTab === "add" ? '#1a237e' : '#f8f9fa',
              color: activeTab === "add" ? 'white' : '#333',
              border: 'none',
              borderRadius: '4px',
              cursor: 'pointer',
              fontWeight: '500'
            }}
          >
            ➕ {editMode ? 'Edit Produk' : 'Tambah Produk'}
          </button>
        </div>

        {/* DASHBOARD PAGE */}
        {activeTab === "dashboard" && (
          <div style={{ 
            background: 'white', 
            padding: '30px', 
            borderRadius: '8px',
            boxShadow: '0 2px 5px rgba(0,0,0,0.05)'
          }}>
            <h2 style={{ fontSize: '20px', fontWeight: 'bold', marginBottom: '20px', color: '#333' }}>
              📊 Dashboard Admin Toko Sepatu
            </h2>
            
            <div style={{ 
              display: 'grid', 
              gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', 
              gap: '15px',
              marginBottom: '30px'
            }}>
              <div style={{ background: '#e3f2fd', padding: '20px', borderRadius: '8px', textAlign: 'center' }}>
                <div style={{ fontSize: '28px', fontWeight: 'bold', color: '#1a237e' }}>{products.length}</div>
                <div>Total Produk Sepatu</div>
              </div>
              
              <div style={{ background: '#f3e5f5', padding: '20px', borderRadius: '8px', textAlign: 'center' }}>
                <div style={{ fontSize: '28px', fontWeight: 'bold', color: '#7b1fa2' }}>
                  {products.reduce((sum, p) => sum + p.reviews, 0)}
                </div>
                <div>Total Review</div>
              </div>
              
              <div style={{ background: '#e8f5e9', padding: '20px', borderRadius: '8px', textAlign: 'center' }}>
                <div style={{ fontSize: '28px', fontWeight: 'bold', color: '#2e7d32' }}>
                  {products.reduce((sum, p) => sum + p.stock, 0)}
                </div>
                <div>Total Stok</div>
              </div>
              
              <div style={{ background: '#fff3e0', padding: '20px', borderRadius: '8px', textAlign: 'center' }}>
                <div style={{ fontSize: '28px', fontWeight: 'bold', color: '#e65100' }}>
                  Rp {products.reduce((sum, p) => sum + p.price * p.stock, 0).toLocaleString()}
                </div>
                <div>Nilai Stok</div>
              </div>
            </div>
          </div>
        )}

        {/* PRODUCTS PAGE */}
        {activeTab === "products" && (
          <div>
            <h2 style={{ fontSize: '20px', fontWeight: 'bold', marginBottom: '16px', color: '#333' }}>
              👟 Daftar Produk Sepatu
            </h2>
            
            {products.length === 0 ? (
              <div style={{ textAlign: 'center', color: '#666', padding: '40px', background: 'white', borderRadius: '8px' }}>
                <div style={{ fontSize: '48px', marginBottom: '16px' }}>👟</div>
                <div>Belum ada produk sepatu.</div>
                <button
                  onClick={() => setActiveTab("add")}
                  style={{
                    marginTop: '16px',
                    padding: '10px 20px',
                    background: '#1a237e',
                    color: 'white',
                    border: 'none',
                    borderRadius: '4px',
                    cursor: 'pointer'
                  }}
                >
                  ➕ Tambah Produk Pertama
                </button>
              </div>
            ) : (
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '20px' }}>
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
                        {product.description}
                      </div>
                      
                      <div style={{ fontSize: '13px', color: '#555', marginBottom: '12px' }}>
                        <div>Brand: {product.brand} | Size: {product.size}</div>
                        <div>Stok: {product.stock} | Rating: {product.rating} ⭐</div>
                      </div>
                      
                      <div style={{ display: 'flex', gap: '10px' }}>
                        <button
                          onClick={() => startEditProduct(product)}
                          style={{
                            flex: 1,
                            padding: '8px',
                            background: '#2196f3',
                            color: 'white',
                            border: 'none',
                            borderRadius: '4px',
                            cursor: 'pointer',
                            fontSize: '13px'
                          }}
                        >
                          ✏️ Edit
                        </button>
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
                          👁️ Review
                        </button>
                        <button
                          onClick={() => deleteProduct(product.id)}
                          style={{
                            flex: 1,
                            padding: '8px',
                            background: '#dc3545',
                            color: 'white',
                            border: 'none',
                            borderRadius: '4px',
                            cursor: 'pointer',
                            fontSize: '13px'
                          }}
                        >
                          🗑️ Hapus
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* ADD/EDIT PRODUCT PAGE */}
        {activeTab === "add" && (
          <div style={{ 
            background: 'white', 
            padding: '30px', 
            borderRadius: '8px',
            maxWidth: '600px',
            margin: '0 auto',
            boxShadow: '0 2px 5px rgba(0,0,0,0.05)'
          }}>
            <h2 style={{ fontSize: '20px', fontWeight: 'bold', marginBottom: '20px', color: '#333' }}>
              {editMode ? '✏️ Edit Produk Sepatu' : '➕ Tambah Produk Sepatu Baru'}
            </h2>
            
            <div style={{ marginBottom: '16px' }}>
              <div style={{ fontSize: '14px', marginBottom: '6px', color: '#666' }}>Nama Sepatu *</div>
              <input
                type="text"
                value={editMode ? productToEdit?.title : newProduct.title}
                onChange={(e) => editMode 
                  ? setProductToEdit({...productToEdit, title: e.target.value})
                  : setNewProduct({...newProduct, title: e.target.value})
                }
                placeholder="Contoh: Nike Air Max 270"
                style={{ width: '100%', padding: '10px', border: '1px solid #ddd', borderRadius: '4px' }}
              />
            </div>
            
            <div style={{ marginBottom: '16px' }}>
              <div style={{ fontSize: '14px', marginBottom: '6px', color: '#666' }}>Harga (Rp) *</div>
              <input
                type="number"
                value={editMode ? productToEdit?.price : newProduct.price}
                onChange={(e) => editMode 
                  ? setProductToEdit({...productToEdit, price: parseInt(e.target.value)})
                  : setNewProduct({...newProduct, price: e.target.value})
                }
                placeholder="1250000"
                style={{ width: '100%', padding: '10px', border: '1px solid #ddd', borderRadius: '4px' }}
              />
            </div>
            
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '15px', marginBottom: '16px' }}>
              <div>
                <div style={{ fontSize: '14px', marginBottom: '6px', color: '#666' }}>Brand</div>
                <input
                  type="text"
                  value={editMode ? productToEdit?.brand : newProduct.brand}
                  onChange={(e) => editMode 
                    ? setProductToEdit({...productToEdit, brand: e.target.value})
                    : setNewProduct({...newProduct, brand: e.target.value})
                  }
                  placeholder="Nike, Adidas, dll"
                  style={{ width: '100%', padding: '10px', border: '1px solid #ddd', borderRadius: '4px' }}
                />
              </div>
              
              <div>
                <div style={{ fontSize: '14px', marginBottom: '6px', color: '#666' }}>Size</div>
                <select
                  value={editMode ? productToEdit?.size : newProduct.size}
                  onChange={(e) => editMode 
                    ? setProductToEdit({...productToEdit, size: e.target.value})
                    : setNewProduct({...newProduct, size: e.target.value})
                  }
                  style={{ width: '100%', padding: '10px', border: '1px solid #ddd', borderRadius: '4px' }}
                >
                  {[38, 39, 40, 41, 42, 43, 44, 45].map(size => (
                    <option key={size} value={size}>{size}</option>
                  ))}
                </select>
              </div>
            </div>
            
            <div style={{ marginBottom: '16px' }}>
              <div style={{ fontSize: '14px', marginBottom: '6px', color: '#666' }}>Stok</div>
              <input
                type="number"
                value={editMode ? productToEdit?.stock : newProduct.stock}
                onChange={(e) => editMode 
                  ? setProductToEdit({...productToEdit, stock: parseInt(e.target.value)})
                  : setNewProduct({...newProduct, stock: e.target.value})
                }
                placeholder="10"
                style={{ width: '100%', padding: '10px', border: '1px solid #ddd', borderRadius: '4px' }}
              />
            </div>
            
            <div style={{ marginBottom: '16px' }}>
              <div style={{ fontSize: '14px', marginBottom: '6px', color: '#666' }}>Gambar (URL)</div>
              <input
                type="text"
                value={editMode ? productToEdit?.image : newProduct.image}
                onChange={(e) => editMode 
                  ? setProductToEdit({...productToEdit, image: e.target.value})
                  : setNewProduct({...newProduct, image: e.target.value})
                }
                placeholder="https://example.com/sepatu.jpg"
                style={{ width: '100%', padding: '10px', border: '1px solid #ddd', borderRadius: '4px' }}
              />
            </div>
            
            <div style={{ marginBottom: '24px' }}>
              <div style={{ fontSize: '14px', marginBottom: '6px', color: '#666' }}>Deskripsi</div>
              <textarea
                value={editMode ? productToEdit?.description : newProduct.description}
                onChange={(e) => editMode 
                  ? setProductToEdit({...productToEdit, description: e.target.value})
                  : setNewProduct({...newProduct, description: e.target.value})
                }
                placeholder="Deskripsi sepatu..."
                rows={4}
                style={{ width: '100%', padding: '10px', border: '1px solid #ddd', borderRadius: '4px' }}
              />
            </div>
            
            <div style={{ display: 'flex', gap: '12px' }}>
              <button
                onClick={() => {
                  setActiveTab("products");
                  setEditMode(false);
                  setProductToEdit(null);
                }}
                style={{
                  flex: 1,
                  padding: '12px',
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
                onClick={editMode ? updateProduct : addProduct}
                style={{
                  flex: 1,
                  padding: '12px',
                  background: editMode ? '#ff9800' : '#1a237e',
                  color: 'white',
                  border: 'none',
                  borderRadius: '4px',
                  cursor: 'pointer'
                }}
              >
                {editMode ? 'Update Produk' : 'Tambah Produk'}
              </button>
            </div>
          </div>
        )}
      </div>

      {/* FOOTER */}
      <div style={{ 
        textAlign: 'center', 
        padding: '20px', 
        color: '#666',
        fontSize: '14px',
        borderTop: '1px solid #ddd',
        marginTop: '40px',
        background: 'white'
      }}>
        <div><strong>URL:</strong> /admin/dashboard • <strong>Access Level:</strong> Admin Only</div>
        <div style={{ fontSize: '12px', marginTop: '5px', color: '#888' }}>
          ⛔ User biasa akan mendapatkan <strong>FORBIDDEN</strong> jika mencoba akses
        </div>
      </div>
    </div>
  );
}