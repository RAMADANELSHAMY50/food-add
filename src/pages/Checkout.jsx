import { useState } from 'react';
import { useCart } from '../context/CartContext';
import { useNavigate } from 'react-router-dom';
import Button from '../components/Button';
import './Checkout.css';

const Checkout = () => {
    const { cartItems, cartTotal, clearCart } = useCart();
    const navigate = useNavigate();
    const [loading, setLoading] = useState(false);

    // Redirect if cart is empty
    if (cartItems.length === 0) {
        navigate('/cart');
        return null;
    }

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        // Simulate API call
        await new Promise(resolve => setTimeout(resolve, 2000));
        clearCart();
        setLoading(false);
        alert('Order placed successfully!');
        navigate('/');
    };

    return (
        <div className="checkout-page fade-in">
            <div className="container">
                <h1>Complete your <span className="text-primary">Order</span></h1>

                <div className="checkout-content">
                    <div className="checkout-form-section">
                        <h2>Shipping Details</h2>
                        <form id="checkout-form" onSubmit={handleSubmit}>
                            <div className="form-group">
                                <label>Full Name</label>
                                <input type="text" required placeholder="John Doe" />
                            </div>
                            <div className="form-group">
                                <label>Email Address</label>
                                <input type="email" required placeholder="john@example.com" />
                            </div>
                            <div className="form-group">
                                <label>Delivery Address</label>
                                <textarea required rows="3" placeholder="123 Food Street, Tasty City"></textarea>
                            </div>
                            <div className="form-row">
                                <div className="form-group">
                                    <label>City</label>
                                    <input type="text" required />
                                </div>
                                <div className="form-group">
                                    <label>Zip Code</label>
                                    <input type="text" required />
                                </div>
                            </div>

                            <h2>Payment Details</h2>
                            <div className="form-group">
                                <label>Card Number</label>
                                <input type="text" placeholder="**** **** **** ****" />
                            </div>
                            <div className="form-row">
                                <div className="form-group">
                                    <label>Expiry Date</label>
                                    <input type="text" placeholder="MM/YY" />
                                </div>
                                <div className="form-group">
                                    <label>CVV</label>
                                    <input type="text" placeholder="123" />
                                </div>
                            </div>
                        </form>
                    </div>

                    <div className="checkout-summary">
                        <h2>Order Review</h2>
                        <div className="order-items">
                            {cartItems.map(item => (
                                <div key={item.id} className="order-item">
                                    <span>{item.quantity}x {item.name}</span>
                                    <span>${(item.price * item.quantity).toFixed(2)}</span>
                                </div>
                            ))}
                        </div>
                        <div className="summary-row total">
                            <span>Total to Pay</span>
                            <span>${(cartTotal + 2.99).toFixed(2)}</span>
                        </div>

                        <Button
                            className="place-order-btn"
                            size="lg"
                            type="submit"
                            form="checkout-form"
                            disabled={loading}
                        >
                            {loading ? 'Processing...' : 'Place Order'}
                        </Button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Checkout;
