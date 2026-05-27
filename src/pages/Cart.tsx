import { useMemo } from "react";
import { useAppDispatch, useAppSelector } from "../store/hooks";
import { clearCart, removeFromCart, updateQuantity } from "../features/cart/cartSlice";

function Cart() {
  const dispatch = useAppDispatch();
  const products = useAppSelector((state) => state.products.items);
  const cartItems = useAppSelector((state) => state.cart.items);

  const enrichedItems = useMemo(
    () =>
      cartItems
        .map((item) => ({
          ...item,
          product: products.find((product) => product.id === item.productId),
        }))
        .filter((entry) => entry.product),
    [cartItems, products]
  );

  const total = enrichedItems.reduce((sum, entry) => sum + (entry.product?.price ?? 0) * entry.quantity, 0);

  if (!enrichedItems.length) {
    return (
      <section className="cart-empty">
        <h2>Your cart is empty</h2>
        <p>When you add products, they will appear here so you can review them before checkout.</p>
      </section>
    );
  }

  return (
    <section>
      <div className="section-title">
        <div>
          <h2>Shopping cart</h2>
          <p>Review your items, update quantities, or clear the cart to start over.</p>
        </div>
      </div>
      <div className="cart-list">
        {enrichedItems.map((entry) => (
          <article key={entry.productId} className="cart-card">
            <img src={entry.product?.image} alt={entry.product?.name} />
            <div className="cart-card-body">
              <div>
                <h3 className="cart-card-title">{entry.product?.name}</h3>
                <p className="product-meta">${entry.product?.price.toFixed(2)} each</p>
              </div>
              <div className="cart-card-actions">
                <div className="quantity-control">
                  <button type="button" onClick={() => dispatch(updateQuantity({ productId: entry.productId, quantity: entry.quantity - 1 }))}>
                    −
                  </button>
                  <input type="text" readOnly value={entry.quantity} />
                  <button type="button" onClick={() => dispatch(updateQuantity({ productId: entry.productId, quantity: entry.quantity + 1 }))}>
                    +
                  </button>
                </div>
                <button type="button" className="button" onClick={() => dispatch(removeFromCart(entry.productId))}>
                  Remove
                </button>
              </div>
            </div>
          </article>
        ))}
      </div>
      <section className="cart-summary">
        <div className="summary-row">
          <span>Total</span>
          <strong>${total.toFixed(2)}</strong>
        </div>
        <button type="button" className="primary-button" onClick={() => dispatch(clearCart())}>
          Clear cart
        </button>
      </section>
    </section>
  );
}

export default Cart;
