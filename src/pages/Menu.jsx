import { useEffect, useState } from 'react';
import { getMenuItems } from '../services/api';
import ProductCard from '../components/ProductCard';
import Button from '../components/Button';
import clsx from 'clsx';
import './Menu.css';

const Menu = () => {
    const [products, setProducts] = useState([]);
    const [filteredProducts, setFilteredProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [activeCategory, setActiveCategory] = useState('All');

    // Derived categories from products
    const categories = ['All', ...new Set(products.map(p => p.category))];

    useEffect(() => {
        const fetchMenu = async () => {
            try {
                const data = await getMenuItems();
                setProducts(data);
                setFilteredProducts(data);
            } catch (error) {
                console.error("Failed to fetch menu:", error);
            } finally {
                setLoading(false);
            }
        };

        fetchMenu();
    }, []);

    useEffect(() => {
        if (activeCategory === 'All') {
            setFilteredProducts(products);
        } else {
            setFilteredProducts(products.filter(p => p.category === activeCategory));
        }
    }, [activeCategory, products]);

    return (
        <div className="menu-page fade-in">
            <div className="container">
                <header className="menu-header">
                    <h1>Our <span className="text-primary">Menu</span></h1>
                    <p>Choose from our delicious selection of meals.</p>
                </header>

                {/* Category Filter */}
                <div className="category-filter">
                    {categories.map(cat => (
                        <button
                            key={cat}
                            className={clsx('category-btn', activeCategory === cat && 'active')}
                            onClick={() => setActiveCategory(cat)}
                        >
                            {cat}
                        </button>
                    ))}
                </div>

                {loading ? (
                    <div className="loading-state">
                        <div className="spinner"></div>
                    </div>
                ) : (
                    <div className="products-grid">
                        {filteredProducts.map(product => (
                            <ProductCard key={product.id} product={product} />
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
};

export default Menu;
