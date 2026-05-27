import { Link } from "react-router-dom";
import { useAppSelector } from "../store/hooks";
import ProductCard from "../components/ProductCard";
import SectionTitle from "../components/SectionTitle";

function Home() {
  const products = useAppSelector((state) => state.products.items);
  const featured = products.slice(0, 4);
  const categories = Array.from(new Set(products.map((product) => product.category)));

  return (
    <section>
      <div className="hero-card">
        <div className="hero-copy">
          <p className="badge">Premium storefront</p>
          <h1>Design your storefront with modern performance and intuitive shopping.</h1>
          <p>
            LogicStore is a responsive ecommerce frontend built with React, Redux-ready state, and Vite-powered performance. It’s the perfect base to connect your backend later.
          </p>
          <div className="hero-actions">
            <Link className="primary-button" to="/shop">
              Browse products
            </Link>
            <Link className="button" to="/cart">
              View cart
            </Link>
          </div>
        </div>
        <div className="info-panel">
          <h3>Fast commerce experience</h3>
          <p>
            Practice Redux workflows, connect a backend API, and polish the UX with a production-ready responsive layout.
          </p>
        </div>
      </div>

      <div className="section-title">
        <div>
          <h2>Top categories</h2>
          <p>Hand-picked collections to keep your storefront fresh and easy to shop.</p>
        </div>
      </div>
      <div className="category-bar">
        {categories.map((category) => (
          <span key={category} className="category-pill">
            {category}
          </span>
        ))}
      </div>

      <div className="section-title">
        <div>
          <h2>Featured products</h2>
          <p>Products ready for action in your new ecommerce store.</p>
        </div>
      </div>
      <div className="product-grid">
        {featured.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </section>
  );
}

export default Home;
