import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getProductById } from '../services/api'; // I need to ensure this is exported from api.js
import Button from '../components/Button';
import { useCart } from '../context/CartContext';
import { Minus, Plus, Star, ArrowLeft, Clock } from 'lucide-react';
import './ProductDetails.css';

const ProductDetails = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const { addToCart } = useCart();
    const [product, setProduct] = useState(null);
    const [loading, setLoading] = useState(true);
    const [quantity, setQuantity] = useState(1);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchProduct = async () => {
            // I need to make sure getProductById is implemented in api.js
            // I added it in the previous step, so it should be there.
            try {
                const data = await getProductById(id);
                setProduct(data);
            } catch (err) {
                setError("Product not found");
            } finally {
                setLoading(false);
            }
        };
        fetchProduct();
    }, [id]);

    const handleQuantityChange = (delta) => {
        setQuantity(prev => Math.max(1, prev + delta));
    };

    const handleAddToCart = () => {
        addToCart(product, quantity);
        // Maybe show a toast here? For now just log or navigate
        navigate('/cart');
    };

    if (loading) return <div className="loading-state"><div className="spinner"></div></div>;
    if (error) return <div className="error-state"><h2>{error}</h2><Button onClick={() => navigate('/menu')}>Back to Menu</Button></div>;

    return (
        <div className="product-details-page fade-in">
            <div className="container">
                <Button variant="ghost" className="back-btn" onClick={() => navigate(-1)}>
                    <ArrowLeft size={20} /> Back
                </Button>

                <div className="product-details-content">
                    <div className="product-image-large">
                        <img src={product.image} alt={product.name} />
                    </div>

                    <div className="product-info-section">
                        <div className="product-header">
                            <span className="product-category">{product.category}</span>
                            <h1 className="product-title-large">{product.name}</h1>
                            <div className="product-meta">
                                <div className="rating-badge">
                                    <Star size={16} fill="#FFC107" stroke="#FFC107" />
                                    <span>{product.rating} (120+ reviews)</span>
                                </div>
                                <div className="time-badge">
                                    <Clock size={16} />
                                    <span>{product.time}</span>
                                </div>
                            </div>
                        </div>

                        <p className="product-description-large">{product.description}</p>

                        <div className="product-price-section">
                            <span className="price-large">${(product.price * quantity).toFixed(2)}</span>
                            {quantity > 1 && <span className="price-unit">(${product.price}/unit)</span>}
                        </div>

                        <div className="product-actions">
                            <div className="quantity-selector">
                                <button className="qty-btn" onClick={() => handleQuantityChange(-1)}><Minus size={20} /></button>
                                <span className="qty-value">{quantity}</span>
                                <button className="qty-btn" onClick={() => handleQuantityChange(1)}><Plus size={20} /></button>
                            </div>
                            <Button size="lg" className="add-to-cart-btn" onClick={handleAddToCart}>
                                Add to Cart - ${(product.price * quantity).toFixed(2)}
                            </Button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ProductDetails;
