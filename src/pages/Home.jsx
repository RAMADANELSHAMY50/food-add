import { Link } from 'react-router-dom';
import { ArrowRight, Clock, ShieldCheck, Truck } from 'lucide-react';
import Button from '../components/Button';
import ProductCard from '../components/ProductCard';
import { getMenuItems } from '../services/api';
import { useEffect, useState } from 'react';
import './Home.css';

const Home = () => {
    const [featuredProducts, setFeaturedProducts] = useState([]);

    useEffect(() => {
        getMenuItems().then(data => {
            setFeaturedProducts(data.filter(p => p.rating > 4.7).slice(0, 3));
        });
    }, []);

    return (
        <div className="home-page fade-in">
            {/* Hero Section */}
            <section className="hero">
                <div className="container hero-content">
                    <div className="hero-text">
                        <h1 className="hero-title">
                            It's not just Food, <br />
                            It's an <span className="text-primary">Experience</span>.
                        </h1>
                        <p className="hero-subtitle">
                            Order your favorite meals from the best restaurants in town and get them delivered to your doorstep.
                        </p>
                        <div className="hero-actions">
                            <Link to="/menu">
                                <Button size="lg">Order Now</Button>
                            </Link>
                            <Link to="/menu">
                                <Button variant="secondary" size="lg">View Menu</Button>
                            </Link>
                        </div>
                    </div>
                    <div className="hero-image">
                        <img
                            src="https://images.unsplash.com/photo-1504674900247-0877df9cc836?ixlib=rb-1.2.1&auto=format&fit=crop&w=1000&q=80"
                            alt="Delicious Food"
                        />
                    </div>
                </div>
            </section>

            {/* Features Section */}
            <section className="features container">
                <div className="feature-item">
                    <div className="feature-icon"><Clock size={32} /></div>
                    <h3>Fast Delivery</h3>
                    <p>Delivery within 30 minutes</p>
                </div>
                <div className="feature-item">
                    <div className="feature-icon"><ShieldCheck size={32} /></div>
                    <h3>Safe Dining</h3>
                    <p>Best hygiene practices</p>
                </div>
                <div className="feature-item">
                    <div className="feature-icon"><Truck size={32} /></div>
                    <h3>Free Shipping</h3>
                    <p>On orders over $50</p>
                </div>
            </section>

            {/* Popular Items */}
            <section className="popular-items container">
                <div className="section-header">
                    <h2>Popular Dishes</h2>
                    <Link to="/menu" className="see-all">
                        See All <ArrowRight size={16} />
                    </Link>
                </div>
                <div className="products-grid">
                    {featuredProducts.map(product => (
                        <ProductCard key={product.id} product={product} />
                    ))}
                </div>
            </section>
        </div>
    );
};

export default Home;
