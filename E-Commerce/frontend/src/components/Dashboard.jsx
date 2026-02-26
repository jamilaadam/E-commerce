import { useState, useEffect } from 'react';
import axios from 'axios';
import './Dashboard.css';

const Dashboard = () => {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    // Fetch products when component mounts
    useEffect(() => {
        fetchProducts();
    }, []);

    const fetchProducts = async () => {
        try {
            setLoading(true);
            const response = await axios.get('http://localhost:5000/api/products');

            if (response.data.success) {
                setProducts(response.data.data);
            }
            setLoading(false);
        } catch (err) {
            setError('Products soo qaadan kari maayo. Fadlan isku day mar kale.');
            setLoading(false);
            console.error('Error fetching products:', err);
        }
    };

    const handleDelete = async (id) => {
        if (window.confirm('Ma hubtaa inaad tirtireyso product-kan?')) {
            try {
                await axios.delete(`http://localhost:5000/api/products/${id}`);
                // Refresh products after delete
                fetchProducts();
            } catch (err) {
                alert('Product tirtiri kari maayo');
                console.error('Error deleting product:', err);
            }
        }
    };

    if (loading) {
        return (
            <div className="dashboard">
                <div className="loading">
                    <div className="spinner"></div>
                    <p>Soo raraya products...</p>
                </div>
            </div>
        );
    }

    if (error) {
        return (
            <div className="dashboard">
                <div className="error-message">
                    <i className="fas fa-exclamation-circle"></i>
                    <p>{error}</p>
                    <button onClick={fetchProducts} className="retry-btn">
                        Isku day mar kale
                    </button>
                </div>
            </div>
        );
    }

    return (
        <div className="dashboard">
            <div className="dashboard-header">
                <h1>Products Dashboard</h1>
                <div className="stats">
                    <div className="stat-card">
                        <i className="fas fa-box"></i>
                        <div>
                            <h3>{products.length}</h3>
                            <p>Total Products</p>
                        </div>
                    </div>
                    <div className="stat-card">
                        <i className="fas fa-check-circle"></i>
                        <div>
                            <h3>{products.filter(p => p.stock > 0).length}</h3>
                            <p>In Stock</p>
                        </div>
                    </div>
                    <div className="stat-card">
                        <i className="fas fa-times-circle"></i>
                        <div>
                            <h3>{products.filter(p => p.stock === 0).length}</h3>
                            <p>Out of Stock</p>
                        </div>
                    </div>
                </div>
            </div>

            <div className="products-grid">
                {products.length === 0 ? (
                    <div className="no-products">
                        <i className="fas fa-inbox"></i>
                        <p>Products ma jiraan</p>
                    </div>
                ) : (
                    products.map((product) => (
                        <div key={product._id} className="product-card">
                            <div className="product-image">
                                {product.image ? (
                                    <img
                                        src={`http://localhost:5000${product.image}`}
                                        alt={product.name}
                                        onError={(e) => {
                                            e.target.src = 'https://via.placeholder.com/300x200?text=No+Image';
                                        }}
                                    />
                                ) : (
                                    <div className="no-image">
                                        <i className="fas fa-image"></i>
                                    </div>
                                )}
                                <span className={`stock-badge ${product.stock > 0 ? 'in-stock' : 'out-stock'}`}>
                                    {product.stock > 0 ? `Stock: ${product.stock}` : 'Out of Stock'}
                                </span>
                            </div>

                            <div className="product-info">
                                <h3>{product.name}</h3>
                                <p className="category">
                                    <i className="fas fa-tag"></i> {product.category}
                                </p>
                                <p className="description">{product.description}</p>
                                <div className="product-footer">
                                    <span className="price">${product.price.toFixed(2)}</span>
                                    <div className="actions">
                                        <button className="btn-edit" title="Edit">
                                            <i className="fas fa-edit"></i>
                                        </button>
                                        <button
                                            className="btn-delete"
                                            onClick={() => handleDelete(product._id)}
                                            title="Delete"
                                        >
                                            <i className="fas fa-trash"></i>
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))
                )}
            </div>
        </div>
    );
};

export default Dashboard;
