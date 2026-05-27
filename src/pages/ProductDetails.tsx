import { useMemo } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useAppDispatch, useAppSelector } from "../store/hooks";
import { addToCart } from "../features/cart/cartSlice";

function ProductDetails() {
  const { productId } = useParams();
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const products = useAppSelector((state) => state.products.items);

  const product = useMemo(() => products.find((item) => item.id === productId), [productId, products]);

  if (!product) {
    return (
      <section className="not-found">
        <h2>Product not found</h2>
        <p>We could not locate that product. Please check the product URL or return to the shop.</p>
      </section>
    );
  }

  return (
    <section>
      <div className="section-title">
        <div>
          <h2>{product.name}</h2>
          <p>{product.category} · {product.rating.toFixed(1)} ★</p>
        </div>
      </div>
      <div className="hero-card">
        <img src={product.image} alt={product.name} />
        <div className="hero-copy">
          <p className="badge">{product.badge ?? "New arrival"}</p>
          <h1>{product.name}</h1>
          <p>{product.description}</p>
          <div className="product-meta">
            <span>${product.price.toFixed(2)}</span>
            <span>{product.inStock ? "In stock" : "Sold out"}</span>
          </div>
          <div className="hero-actions">
            <button
              type="button"
              className="primary-button"
              onClick={() => dispatch(addToCart({ productId: product.id }))}
            >
              Add to cart
            </button>
            <button type="button" className="button" onClick={() => navigate(-1)}>
              Back to shop
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

export default ProductDetails;
