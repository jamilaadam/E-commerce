import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import './Header.css';

const Header = () => {
    const [products, setProducts] = useState([]);
    const [searchTerm, setSearchTerm] = useState('');
    const [showDropdown, setShowDropdown] = useState(false);
    const [cartCount, setCartCount] = useState(0);

    useEffect(() => {
        fetchProducts();
    }, []);

    const fetchProducts = async () => {
        try {
            const response = await axios.get('http://localhost:5000/api/products');
            if (response.data.success) {
                setProducts(response.data.data);
            }
        } catch (err) {
            console.error('Error fetching products:', err);
        }
    };

    // Filter products based on search
    const filteredProducts = products.filter(product =>
        product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        product.category.toLowerCase().includes(searchTerm.toLowerCase())
    );

    const handleSearch = (e) => {
        setSearchTerm(e.target.value);
        setShowDropdown(e.target.value.length > 0);
    };

    return (
        <header className="header">
            <div className="header-container">
                {/* Logo */}
                <div className="logo">
                    <Link to="/">
                        <i className="fas fa-shopping-bag"></i>
                        <span>E-Commerce</span>
                    </Link>
                </div>

                {/* Search Bar with Product Suggestions */}
                <div className="search-container">
                    <div className="search-box">
                        <i className="fas fa-search"></i>
                        <input
                            type="text"
                            placeholder="Raadi products..."
                            value={searchTerm}
                            onChange={handleSearch}
                            onFocus={() => searchTerm && setShowDropdown(true)}
                        />
                        {searchTerm && (
                            <button
                                className="clear-search"
                                onClick={() => {
                                    setSearchTerm('');
                                    setShowDropdown(false);
                                }}
                            >
                                <i className="fas fa-times"></i>
                            </button>
                        )}
                    </div>

                    {/* Search Dropdown with Products */}
                    {showDropdown && (
                        <div className="search-dropdown">
                            {filteredProducts.length > 0 ? (
                                <>
                                    <div className="dropdown-header">
                                        <span>{filteredProducts.length} natiijooyinka</span>
                                    </div>
                                    <div className="dropdown-products">
                                        {filteredProducts.slice(0, 5).map(product => (
                                            <Link
                                                key={product._id}
                                                to={`/product/${product._id}`}
                                                className="dropdown-product-item"
                                                onClick={() => {
                                                    setShowDropdown(false);
                                                    setSearchTerm('');
                                                }}
                                            >
                                                <div className="product-thumb">
                                                    {product.image ? (
                                                        <img
                                                            src={`http://localhost:5000${product.image}`}
                                                            alt={product.name}
                                                        />
                                                    ) : (
                                                        <div className="no-thumb">
                                                            <i className="fas fa-image"></i>
                                                        </div>
                                                    )}
                                                </div>
                                                <div className="product-details">
                                                    <h4>{product.name}</h4>
                                                    <p className="category-tag">{product.category}</p>
                                                    <span className="price">${product.price.toFixed(2)}</span>
                                                </div>
                                            </Link>
                                        ))}
                                    </div>
                                    {filteredProducts.length > 5 && (
                                        <div className="dropdown-footer">
                                            <Link to="/products" onClick={() => setShowDropdown(false)}>
                                                Arag dhammaan {filteredProducts.length} products
                                                <i className="fas fa-arrow-right"></i>
                                            </Link>
                                        </div>
                                    )}
                                </>
                            ) : (
                                <div className="no-results">
                                    <i className="fas fa-search"></i>
                                    <p>Natiijo lama helin "{searchTerm}"</p>
                                </div>
                            )}
                        </div>
                    )}
                </div>

                {/* Navigation */}
                <nav className="nav-menu">
                    <Link to="/" className="nav-link">
                        <i className="fas fa-home"></i>
                        <span>Home</span>
                    </Link>
                    <Link to="/products" className="nav-link">
                        <i className="fas fa-box"></i>
                        <span>Products</span>
                        <span className="badge">{products.length}</span>
                    </Link>
                    <Link to="/dashboard" className="nav-link">
                        <i className="fas fa-chart-line"></i>
                        <span>Dashboard</span>
                    </Link>
                    <Link to="/cart" className="nav-link cart-link">
                        <i className="fas fa-shopping-cart"></i>
                        <span>Cart</span>
                        {cartCount > 0 && <span className="cart-badge">{cartCount}</span>}
                    </Link>
                </nav>
            </div>

            {/* Overlay when dropdown is open */}
            {showDropdown && (
                <div
                    className="dropdown-overlay"
                    onClick={() => setShowDropdown(false)}
                ></div>
            )}
        </header>
    );
};

export default Header;
