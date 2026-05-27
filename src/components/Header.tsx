import { NavLink } from "react-router-dom";
import { useAppSelector } from "../store/hooks";

function Header() {
  const totalItems = useAppSelector((state) => state.cart.items.reduce((sum, item) => sum + item.quantity, 0));

  return (
    <header className="site-header">
      <div className="header-inner">
        <NavLink className="site-title" to="/">
          <span>Logic</span>Store
        </NavLink>
        <nav className="nav-links">
          <NavLink className={({ isActive }) => (isActive ? "nav-link active" : "nav-link")} to="/">
            Home
          </NavLink>
          <NavLink className={({ isActive }) => (isActive ? "nav-link active" : "nav-link")} to="/shop">
            Shop
          </NavLink>
          <NavLink className={({ isActive }) => (isActive ? "nav-link active" : "nav-link")} to="/cart">
            Cart
          </NavLink>
        </nav>
        <NavLink className="cart-badge" to="/cart">
          <span>{totalItems}</span> Cart
        </NavLink>
      </div>
    </header>
  );
}

export default Header;
