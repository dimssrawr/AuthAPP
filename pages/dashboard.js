import { useState, useEffect } from "react";
import { useRouter } from "next/router";

export default function Dashboard() {
  const [user, setUser] = useState(null);
  const [products, setProducts] = useState([]);
  const [page, setPage] = useState("products");
  const [newProduct, setNewProduct] = useState({ 
    title: "", 
    price: "", 
    description: "",
    image: ""
  });
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [comment, setComment] = useState("");
  const [rating, setRating] = useState(0);
  const [viewingReviews, setViewingReviews] = useState(null);
  const router = useRouter();

  // Default products
  const sampleProducts = [
    {
      id: 1,
      title: "Nike Air Max 270",
      price: 1250000,
      description: "Sepatu lari premium dengan kenyamanan maksimal",
      image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&h=300&fit=crop",
      seller: "Admin",
      rating: 4.5,
      reviews: 12,
      comments: [
        { user: "John Doe", text: "Sangat nyaman untuk sehari-hari!", rating: 5, date: "2024-03-15" },
        { user: "Sarah Smith", text: "Warnanya lebih bagus dari foto", rating: 4, date: "2024-03-14" }
      ]
    },
    {
      id: 2,
      title: "MacBook Pro M2",
      price: 18500000,
      description: "Laptop profesional untuk produktivitas",
      image: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=400&h=300&fit=crop",
      seller: "Admin",
      rating: 4.8,
      reviews: 24,
      comments: [
        { user: "Tech Enthusiast", text: "Performanya luar biasa!", rating: 5, date: "2024-03-13" }
      ]
    },
    {
      id: 3,
      title: "iPhone 15 Pro",
      price: 15900000,
      description: "Smartphone flagship dengan kamera terbaik",
      image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=400&h=300&fit=crop",
      seller: "Admin",
      rating: 4.3,
      reviews: 8,
      comments: []
    }
  ];

  useEffect(() => {
    const userData = localStorage.getItem("currentUser");
    
    if (!userData) {
      router.push("/");
      return;
    }
    
    const parsedUser = JSON.parse(userData);
    setUser(parsedUser);
    
    const storedProducts = JSON.parse(localStorage.getItem("products")) || sampleProducts;
    setProducts(storedProducts);
  }, [router]);

  const handleLogout = () => {
    localStorage.removeItem("currentUser");
    router.push("/");
  };

  const addProduct = () => {
    if (!newProduct.title || !newProduct.price) {
      alert("Nama produk dan harga harus diisi!");
      return;
    }
    
    const productImage = newProduct.image || "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&h=300&fit=crop";
    
    const product = {
      id: Date.now(),
      title: newProduct.title,
      price: parseInt(newProduct.price),
      description: newProduct.description,
      image: productImage,
      seller: user.name,
      rating: 0,
      reviews: 0,
      comments: [],
      date: new Date().toLocaleDateString('id-ID')
    };
    
    const updatedProducts = [product, ...products];
    setProducts(updatedProducts);
    localStorage.setItem("products", JSON.stringify(updatedProducts));
    
    setNewProduct({ title: "", price: "", description: "", image: "" });
    alert("Produk berhasil ditambahkan!");
  };

  const addReview = () => {
    if (!comment || !rating || !selectedProduct) return;
    
    const updatedProducts = products.map(p => {
      if (p.id === selectedProduct.id) {
        const newRating = (p.rating * p.reviews + rating) / (p.reviews + 1);
        
        return {
          ...p,
          rating: parseFloat(newRating.toFixed(1)),
          reviews: p.reviews + 1,
          comments: [...p.comments, { 
            user: user.name, 
            text: comment, 
            rating: rating,
            date: new Date().toLocaleDateString('id-ID')
          }]
        };
      }
      return p;
    });
    
    setProducts(updatedProducts);
    localStorage.setItem("products", JSON.stringify(updatedProducts));
    
    setSelectedProduct(null);
    setComment("");
    setRating(0);
    alert("Review berhasil ditambahkan!");
  };

  const deleteProduct = (id) => {
    if (window.confirm("Yakin hapus produk ini?")) {
      const updatedProducts = products.filter(p => p.id !== id);
      setProducts(updatedProducts);
      localStorage.setItem("products", JSON.stringify(updatedProducts));
      alert("Produk berhasil dihapus!");
    }
  };

  if (!user) {
    return (
      <div style={{ 
        display: 'flex', 
        justifyContent: 'center', 
        alignItems: 'center', 
        height: '100vh',
        fontSize: '16px',
        color: '#666'
      }}>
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
          {user.role === 'admin' ? '🛠️ Admin Dashboard' : '👤 User Dashboard'}
        </div>
        
        <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
          <div style={{ fontSize: '14px', color: '#333' }}>
            {user.name} ({user.role === 'admin' ? 'ADMIN' : 'USER'})
          </div>
          <button
            onClick={handleLogout}
            style={{
              padding: '6px 12px',
              background: '#dc3545',
              color: 'white',
              border: 'none',
              borderRadius: '4px',
              fontSize: '12px',
              cursor: 'pointer'
            }}
          >
            Logout
          </button>
        </div>
      </div>

      {/* CONTENT */}
      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '20px' }}>
        {/* MENU */}
        <div style={{ 
          display: 'flex', 
          gap: '10px', 
          marginBottom: '24px',
          background: 'white',
          padding: '12px',
          borderRadius: '6px'
        }}>
          <button
            onClick={() => setPage("products")}
            style={{
              padding: '8px 16px',
              background: page === "products" ? '#007bff' : '#f8f9fa',
              color: page === "products" ? 'white' : '#333',
              border: 'none',
              borderRadius: '4px',
              cursor: 'pointer',
              fontSize: '14px'
            }}
          >
            📦 Produk
          </button>
          
          {user.role === "admin" && (
            <button
              onClick={() => setPage("add")}
              style={{
                padding: '8px 16px',
                background: page === "add" ? '#007bff' : '#f8f9fa',
                color: page === "add" ? 'white' : '#333',
                border: 'none',
                borderRadius: '4px',
                cursor: 'pointer',
                fontSize: '14px'
              }}
            >
              ➕ Tambah Produk
            </button>
          )}
          
          {user.role === "user" && (
            <button
              onClick={() => setPage("reviews")}
              style={{
                padding: '8px 16px',
                background: page === "reviews" ? '#007bff' : '#f8f9fa',
                color: page === "reviews" ? 'white' : '#333',
                border: 'none',
                borderRadius: '4px',
                cursor: 'pointer',
                fontSize: '14px'
              }}
            >
              💬 Review Saya
            </button>
          )}
        </div>

        {/* PRODUCTS PAGE */}
        {page === "products" && (
          <div>
            <h2 style={{ fontSize: '20px', fontWeight: 'bold', marginBottom: '16px', color: '#333' }}>
              {user.role === 'admin' ? 'Kelola Produk' : 'Daftar Produk'} ({products.length})
            </h2>
            
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '20px' }}>
              {products.map(product => (
                <div key={product.id} style={{ 
                  background: 'white', 
                  borderRadius: '6px', 
                  overflow: 'hidden',
                  border: '1px solid #ddd'
                }}>
                  {/* PRODUCT IMAGE */}
                  <div style={{ 
                    height: '200px', 
                    backgroundImage: `url(${product.image})`,
                    backgroundSize: 'cover',
                    backgroundPosition: 'center'
                  }}></div>
                  
                  <div style={{ padding: '16px' }}>
                    <div style={{ fontSize: '18px', fontWeight: 'bold', color: '#333', marginBottom: '8px' }}>
                      {product.title}
                    </div>
                    
                    <div style={{ fontSize: '16px', fontWeight: 'bold', color: '#007bff', marginBottom: '8px' }}>
                      Rp {product.price.toLocaleString()}
                    </div>
                    
                    <div style={{ fontSize: '14px', color: '#666', marginBottom: '12px' }}>
                      {product.description}
                    </div>
                    
                    <div style={{ fontSize: '14px', color: '#666', marginBottom: '12px' }}>
                      <div>Penjual: {product.seller}</div>
                      <div>
                        Rating: {product.rating} ⭐ ({product.reviews} review)
                      </div>
                    </div>
                    
                    <div style={{ display: 'flex', gap: '10px' }}>
                      {user.role === "user" && (
                        <button
                          onClick={() => setSelectedProduct(product)}
                          style={{
                            flex: 1,
                            padding: '8px',
                            background: '#28a745',
                            color: 'white',
                            border: 'none',
                            borderRadius: '4px',
                            cursor: 'pointer'
                          }}
                        >
                          Kasih Review
                        </button>
                      )}
                      
                      {user.role === "admin" && (
                        <>
                          <button
                            onClick={() => setViewingReviews(product)}
                            style={{
                              flex: 1,
                              padding: '8px',
                              background: '#6c757d',
                              color: 'white',
                              border: 'none',
                              borderRadius: '4px',
                              cursor: 'pointer'
                            }}
                          >
                            Lihat Review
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
                              cursor: 'pointer'
                            }}
                          >
                            Hapus
                          </button>
                        </>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ADD PRODUCT PAGE */}
        {page === "add" && user.role === "admin" && (
          <div style={{ background: 'white', padding: '24px', borderRadius: '6px', maxWidth: '500px' }}>
            <h2 style={{ fontSize: '20px', fontWeight: 'bold', marginBottom: '20px', color: '#333' }}>
              Tambah Produk Baru
            </h2>
            
            <div style={{ marginBottom: '16px' }}>
              <div style={{ fontSize: '14px', marginBottom: '6px', color: '#666' }}>Nama Produk *</div>
              <input
                type="text"
                value={newProduct.title}
                onChange={(e) => setNewProduct({...newProduct, title: e.target.value})}
                placeholder="Contoh: Nike Air Max"
                style={{ width: '100%', padding: '10px', border: '1px solid #ddd', borderRadius: '4px' }}
              />
            </div>
            
            <div style={{ marginBottom: '16px' }}>
              <div style={{ fontSize: '14px', marginBottom: '6px', color: '#666' }}>Harga (Rp) *</div>
              <input
                type="number"
                value={newProduct.price}
                onChange={(e) => setNewProduct({...newProduct, price: e.target.value})}
                placeholder="1250000"
                style={{ width: '100%', padding: '10px', border: '1px solid #ddd', borderRadius: '4px' }}
              />
            </div>
            
            <div style={{ marginBottom: '16px' }}>
              <div style={{ fontSize: '14px', marginBottom: '6px', color: '#666' }}>Gambar Produk (URL)</div>
              <input
                type="text"
                value={newProduct.image}
                onChange={(e) => setNewProduct({...newProduct, image: e.target.value})}
                placeholder="https://example.com/gambar-produk.jpg"
                style={{ width: '100%', padding: '10px', border: '1px solid #ddd', borderRadius: '4px' }}
              />
              <div style={{ fontSize: '12px', color: '#666', marginTop: '4px' }}>
                Kosongkan untuk menggunakan gambar default
              </div>
            </div>
            
            <div style={{ marginBottom: '24px' }}>
              <div style={{ fontSize: '14px', marginBottom: '6px', color: '#666' }}>Deskripsi</div>
              <textarea
                value={newProduct.description}
                onChange={(e) => setNewProduct({...newProduct, description: e.target.value})}
                placeholder="Deskripsi produk..."
                rows={4}
                style={{ width: '100%', padding: '10px', border: '1px solid #ddd', borderRadius: '4px' }}
              />
            </div>
            
            <button
              onClick={addProduct}
              style={{
                width: '100%',
                padding: '12px',
                background: '#007bff',
                color: 'white',
                border: 'none',
                borderRadius: '4px',
                fontSize: '14px',
                fontWeight: 'bold',
                cursor: 'pointer'
              }}
            >
              Tambah Produk
            </button>
          </div>
        )}

        {/* MY REVIEWS PAGE */}
        {page === "reviews" && user.role === "user" && (
          <div style={{ background: 'white', padding: '24px', borderRadius: '6px' }}>
            <h2 style={{ fontSize: '20px', fontWeight: 'bold', marginBottom: '20px', color: '#333' }}>
              Review Saya
            </h2>
            
            {products.filter(p => p.comments.some(c => c.user === user.name)).length === 0 ? (
              <div style={{ textAlign: 'center', color: '#666', padding: '40px' }}>
                <div style={{ fontSize: '48px', marginBottom: '16px' }}>📝</div>
                <div>Belum ada review.</div>
                <div style={{ fontSize: '14px', marginTop: '8px' }}>Tambah review di halaman produk.</div>
              </div>
            ) : (
              <div>
                {products.filter(p => p.comments.some(c => c.user === user.name)).map(product => (
                  <div key={product.id} style={{ 
                    padding: '16px', 
                    border: '1px solid #ddd', 
                    borderRadius: '6px',
                    marginBottom: '16px'
                  }}>
                    <div style={{ fontSize: '16px', fontWeight: 'bold', marginBottom: '8px' }}>
                      {product.title} - Rp {product.price.toLocaleString()}
                    </div>
                    
                    {product.comments.filter(c => c.user === user.name).map((review, idx) => (
                      <div key={idx} style={{ 
                        background: '#f8f9fa', 
                        padding: '12px', 
                        borderRadius: '4px',
                        marginTop: '8px'
                      }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '4px' }}>
                          <div style={{ fontWeight: 'bold' }}>Anda</div>
                          <div style={{ color: '#ffc107' }}>
                            {"★".repeat(review.rating)}
                          </div>
                        </div>
                        <div style={{ fontStyle: 'italic' }}>"{review.text}"</div>
                        <div style={{ fontSize: '12px', color: '#666', marginTop: '4px' }}>
                          {review.date}
                        </div>
                      </div>
                    ))}
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>

      {/* REVIEW MODAL FOR USERS */}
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
          padding: '20px'
        }}>
          <div style={{ 
            background: 'white', 
            padding: '24px', 
            borderRadius: '6px',
            width: '100%',
            maxWidth: '500px'
          }}>
            <h3 style={{ fontSize: '18px', fontWeight: 'bold', marginBottom: '16px' }}>
              Review {selectedProduct.title}
            </h3>
            
            <div style={{ marginBottom: '16px' }}>
              <div style={{ fontSize: '14px', marginBottom: '8px', color: '#666' }}>Rating (1-5 bintang)</div>
              <div style={{ display: 'flex', gap: '8px' }}>
                {[1,2,3,4,5].map(star => (
                  <button
                    key={star}
                    onClick={() => setRating(star)}
                    style={{
                      fontSize: '24px',
                      background: 'none',
                      border: 'none',
                      cursor: 'pointer',
                      color: star <= rating ? '#ffc107' : '#ddd'
                    }}
                  >
                    ★
                  </button>
                ))}
              </div>
            </div>
            
            <div style={{ marginBottom: '24px' }}>
              <div style={{ fontSize: '14px', marginBottom: '8px', color: '#666' }}>Komentar</div>
              <textarea
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                placeholder="Tulis review Anda..."
                rows={4}
                style={{ width: '100%', padding: '10px', border: '1px solid #ddd', borderRadius: '4px' }}
              />
            </div>
            
            <div style={{ display: 'flex', gap: '12px' }}>
              <button
                onClick={() => setSelectedProduct(null)}
                style={{
                  flex: 1,
                  padding: '10px',
                  background: '#6c757d',
                  color: 'white',
                  border: 'none',
                  borderRadius: '4px',
                  cursor: 'pointer'
                }}
              >
                Batal
              </button>
              <button
                onClick={addReview}
                disabled={!comment || !rating}
                style={{
                  flex: 1,
                  padding: '10px',
                  background: !comment || !rating ? '#ccc' : '#007bff',
                  color: 'white',
                  border: 'none',
                  borderRadius: '4px',
                  cursor: !comment || !rating ? 'not-allowed' : 'pointer'
                }}
              >
                Kirim Review
              </button>
            </div>
          </div>
        </div>
      )}

      {/* VIEW REVIEWS MODAL FOR ADMIN */}
      {viewingReviews && (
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
          padding: '20px'
        }}>
          <div style={{ 
            background: 'white', 
            padding: '24px', 
            borderRadius: '6px',
            width: '100%',
            maxWidth: '600px',
            maxHeight: '80vh',
            overflowY: 'auto'
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
              <h3 style={{ fontSize: '18px', fontWeight: 'bold' }}>
                Review untuk {viewingReviews.title}
              </h3>
              <button
                onClick={() => setViewingReviews(null)}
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
            
            {viewingReviews.comments.length === 0 ? (
              <div style={{ textAlign: 'center', color: '#666', padding: '40px' }}>
                Belum ada review untuk produk ini.
              </div>
            ) : (
              <div>
                {viewingReviews.comments.map((review, index) => (
                  <div key={index} style={{ 
                    padding: '16px', 
                    borderBottom: '1px solid #eee',
                    marginBottom: '12px'
                  }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                      <div style={{ fontWeight: 'bold' }}>{review.user}</div>
                      <div style={{ color: '#ffc107' }}>
                        {"★".repeat(review.rating)}
                      </div>
                    </div>
                    <div style={{ fontStyle: 'italic' }}>"{review.text}"</div>
                    <div style={{ fontSize: '12px', color: '#666', textAlign: 'right', marginTop: '4px' }}>
                      {review.date}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}