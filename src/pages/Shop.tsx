import { useMemo, useState } from "react";
import { useAppSelector } from "../store/hooks";
import ProductCard from "../components/ProductCard";
import SectionTitle from "../components/SectionTitle";

function Shop() {
  const products = useAppSelector((state) => state.products.items);
  const [category, setCategory] = useState("All");

  const categories = useMemo(() => ["All", ...Array.from(new Set(products.map((product) => product.category)))], [products]);
  const filteredProducts = useMemo(
    () => (category === "All" ? products : products.filter((product) => product.category === category)),
    [category, products]
  );

  return (
    <section>
      <SectionTitle title="Shop all products" description="Filter by category and explore a curated product portfolio." />
      <div className="category-bar">
        {categories.map((option) => (
          <button
            key={option}
            type="button"
            className={`category-pill ${option === category ? "active" : ""}`}
            onClick={() => setCategory(option)}
          >
            {option}
          </button>
        ))}
      </div>
      <div className="product-grid">
        {filteredProducts.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </section>
  );
}

export default Shop;
