import { Plus, Star } from 'lucide-react';
import { Link } from 'react-router-dom';
import Button from './Button';
import { useCart } from '../context/CartContext';
import './ProductCard.css';

const ProductCard = ({ product }) => {
    const { addToCart } = useCart();

    const handleAddToCart = (e) => {
        e.preventDefault();
        addToCart(product);
    };

    return (
        <Link to={`/product/${product.id}`} className="product-card">
            <div className="product-image-container">
                <img src={product.image} alt={product.name} className="product-image" loading="lazy" />
                <div className="product-rating">
                    <Star size={14} fill="#FFC107" stroke="#FFC107" />
                    <span>{product.rating}</span>
                </div>
            </div>
            <div className="product-content">
                <div className="product-info">
                    <h3 className="product-title">{product.name}</h3>
                    <p className="product-desc">{product.description}</p>
                </div>
                <div className="product-footer">
                    <span className="product-price">${product.price.toFixed(2)}</span>
                    <button className="add-btn" onClick={handleAddToCart}>
                        <Plus size={20} />
                    </button>
                </div>
            </div>
        </Link>
    );
};

export default ProductCard;
