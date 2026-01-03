import { useCart } from '../context/CartContext';
import { Minus, Plus, Trash2, ArrowRight } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import Button from '../components/Button';
import './Cart.css';

const Cart = () => {
    const { cartItems, removeFromCart, updateQuantity, cartTotal } = useCart();
    const navigate = useNavigate();

    if (cartItems.length === 0) {
        return (
            <div className="cart-page container">
                <div className="empty-cart">
                    <h2>Your cart is empty</h2>
                    <p>Looks like you haven't added any delicious food yet.</p>
                    <Link to="/menu">
                        <Button size="lg">Browse Menu</Button>
                    </Link>
                </div>
            </div>
        );
    }

    return (
        <div className="cart-page fade-in">
            <div className="container">
                <h1>Your <span className="text-primary">Cart</span></h1>

                <div className="cart-content">
                    <div className="cart-items">
                        {cartItems.map(item => (
                            <div key={item.id} className="cart-item">
                                <div className="cart-item-image">
                                    <img src={item.image} alt={item.name} />
                                </div>
                                <div className="cart-item-info">
                                    <div className="cart-item-header">
                                        <h3>{item.name}</h3>
                                        <span className="cart-item-price">${item.price.toFixed(2)}</span>
                                    </div>
                                    <p className="cart-item-desc">{item.category}</p>
                                    <div className="cart-item-actions">
                                        <div className="quantity-controls">
                                            <button onClick={() => updateQuantity(item.id, item.quantity - 1)} disabled={item.quantity <= 1}>
                                                <Minus size={16} />
                                            </button>
                                            <span>{item.quantity}</span>
                                            <button onClick={() => updateQuantity(item.id, item.quantity + 1)}>
                                                <Plus size={16} />
                                            </button>
                                        </div>
                                        <button className="remove-btn" onClick={() => removeFromCart(item.id)}>
                                            <Trash2 size={18} />
                                        </button>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>

                    <div className="cart-summary">
                        <h2>Order Summary</h2>
                        <div className="summary-row">
                            <span>Subtotal</span>
                            <span>${cartTotal.toFixed(2)}</span>
                        </div>
                        <div className="summary-row">
                            <span>Delivery Fee</span>
                            <span>$2.99</span>
                        </div>
                        <div className="summary-row total">
                            <span>Total</span>
                            <span>${(cartTotal + 2.99).toFixed(2)}</span>
                        </div>
                        <Button className="checkout-btn" onClick={() => navigate('/checkout')}>
                            Proceed to Checkout <ArrowRight size={20} />
                        </Button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Cart;
