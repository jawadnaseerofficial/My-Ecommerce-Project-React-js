import { Link } from "react-router-dom";
import type { Product } from "../types";

function ProductCard({ product }: { product: Product }) {
  return (
    <article className="product-card">
      <img src={product.image} alt={product.name} />
      <div className="product-card-content">
        <div className="product-meta">
          <span>{product.category}</span>
          <span>★ {product.rating.toFixed(1)}</span>
        </div>
        <div>
          <h3 className="product-title">{product.name}</h3>
          <p className="product-description">{product.description}</p>
        </div>
        <div className="product-meta">
          <span>${product.price.toFixed(2)}</span>
          {product.badge ? <span className="badge">{product.badge}</span> : null}
        </div>
        <div className="product-actions">
          <Link className="button" to={`/product/${product.id}`}>
            View details
          </Link>
          <Link className="primary-button" to={`/product/${product.id}`}>
            Add to cart
          </Link>
        </div>
      </div>
    </article>
  );
}

export default ProductCard;
