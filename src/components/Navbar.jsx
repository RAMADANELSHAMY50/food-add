import { Link, NavLink } from 'react-router-dom';
import { ShoppingCart, User, Menu as MenuIcon, X } from 'lucide-react';
import { useState } from 'react';
import clsx from 'clsx';
import Button from './Button';
import './Navbar.css';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';

const Navbar = () => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const { cartCount } = useCart();
    const { user, logout } = useAuth();

    return (
        <nav className="navbar">
            <div className="container navbar-content">
                <Link to="/" className="logo">
                    Food<span className="text-primary">App</span>
                </Link>

                {/* Desktop Menu */}
                <div className="nav-links desktop-only">
                    <NavLink to="/" className={({ isActive }) => clsx('nav-link', isActive && 'active')}>Home</NavLink>
                    <NavLink to="/menu" className={({ isActive }) => clsx('nav-link', isActive && 'active')}>Menu</NavLink>
                    <NavLink to="/orders" className={({ isActive }) => clsx('nav-link', isActive && 'active')}>My Orders</NavLink>
                </div>

                <div className="nav-actions">
                    <Link to="/cart" className="action-icon cart-icon">
                        <ShoppingCart size={24} />
                        {cartCount > 0 && <span className="cart-badge">{cartCount}</span>}
                    </Link>

                    {user ? (
                        <div className="user-menu-desktop">
                            <span className="user-greeting">Hi, {user.name.split(' ')[0]}</span>
                            <button className="logout-btn" onClick={logout}>Logout</button>
                        </div>
                    ) : (
                        <Link to="/login" className="action-icon desktop-only">
                            <User size={24} />
                        </Link>
                    )}

                    <button className="mobile-only menu-toggle" onClick={() => setIsMenuOpen(true)}>
                        <MenuIcon size={24} />
                    </button>
                </div>
            </div>

            {/* Mobile Menu Drawer */}
            <div className={clsx('mobile-menu-overlay', isMenuOpen && 'open')} onClick={() => setIsMenuOpen(false)}>
                <div className="mobile-menu" onClick={e => e.stopPropagation()}>
                    <div className="mobile-header">
                        <span className="logo">Menu</span>
                        <button className="close-btn" onClick={() => setIsMenuOpen(false)}>
                            <X size={24} />
                        </button>
                    </div>
                    <div className="mobile-links">
                        <NavLink to="/" onClick={() => setIsMenuOpen(false)} className="mobile-link">Home</NavLink>
                        <NavLink to="/menu" onClick={() => setIsMenuOpen(false)} className="mobile-link">Menu</NavLink>
                        <NavLink to="/orders" onClick={() => setIsMenuOpen(false)} className="mobile-link">My Orders</NavLink>
                        <hr />
                        {user ? (
                            <button className="mobile-link logout-mobile-btn" onClick={() => { logout(); setIsMenuOpen(false); }}>Logout</button>
                        ) : (
                            <Link to="/login" onClick={() => setIsMenuOpen(false)} className="mobile-link">Login / Register</Link>
                        )}
                    </div>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
