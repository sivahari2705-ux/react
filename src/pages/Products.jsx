import { useEffect, useState, useContext } from "react";
import { Link, useNavigate } from "react-router-dom";
import { getProducts } from "../services/api";
import "../styles/Products.css";
import { AuthContext } from "../AuthContext";
import { CartContext } from "../CartContext";

const STORAGE_KEY = "reactapp_products";

function Products() {
  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState("");
  const { role } = useContext(AuthContext);
  const { addToCart } = useContext(CartContext);
  const navigate = useNavigate();

  // form state for adding new product
  const [title, setTitle] = useState("");
  const [price, setPrice] = useState("");
  const [category, setCategory] = useState("");
  const [image, setImage] = useState("");

  useEffect(() => {
    const cached = localStorage.getItem(STORAGE_KEY);
    if (cached) {
      try {
        setProducts(JSON.parse(cached));
        return;
      } catch (e) {
        console.warn("Failed to parse cached products", e);
      }
    }

    getProducts().then((res) => {
      setProducts(res.data);
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(res.data));
      } catch (e) {}
    });
  }, []);

  // persist a products array to localStorage
  const persist = (next) => {
    setProducts(next);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch (e) {}
  };

  const addProduct = () => {
    if (!title.trim() || !price) {
      alert("Please provide a product title and price.");
      return;
    }

    const newProduct = {
      id: Date.now(),
      title: title.trim(),
      price: parseFloat(price),
      category: category || "uncategorized",
      image: image || "https://via.placeholder.com/200?text=No+Image",
    };

    const next = [...products, newProduct];
    persist(next);

    setTitle("");
    setPrice("");
    setCategory("");
    setImage("");
  };

  const deleteProduct = (id) => {
    if (!window.confirm("Delete this product?")) return;
    const next = products.filter((p) => p.id !== id);
    persist(next);
  };

  const filtered = products.filter((product) =>
    product.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <section className="page-panel products-page">
      <div className="section-header">
        <div>
          <h2>Products</h2>
          <p>Search, add, and delete products in the local catalog.</p>
        </div>
        <input
          className="search-input"
          type="text"
          placeholder="Search products..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      {/* show add form only to admin */}
      {role === "admin" && (
        <div className="add-product">
          <h3>Add Product</h3>
          <div className="add-form">
            <input
              type="text"
              placeholder="Title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
            />
            <input
              type="number"
              placeholder="Price"
              value={price}
              onChange={(e) => setPrice(e.target.value)}
              step="0.01"
              min="0"
            />
            <input
              type="text"
              placeholder="Category"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
            />
            <input
              type="text"
              placeholder="Image URL (optional)"
              value={image}
              onChange={(e) => setImage(e.target.value)}
            />
            <button className="btn-add-product" onClick={addProduct}>
              Add Product
            </button>
          </div>
        </div>
      )}

      <div className="card-grid">
        {filtered.map((product) => (
          <article key={product.id} className="product-card">
            <Link to={`/products/${product.id}`} className="product-link">
              <img src={product.image} alt={product.title} />
              <h3>{product.title}</h3>
            </Link>
            <p className="product-price">${product.price.toFixed(2)}</p>
            <p className="product-category">{product.category}</p>
            <div className="product-actions">
              {role === "user" && (
                <>
                  <button
                    className="btn-add-to-cart"
                    onClick={() => {
                      addToCart(product);
                      alert("Added to cart!");
                    }}
                  >
                    Add to Cart
                  </button>
                  <button
                    className="btn-buy-now"
                    onClick={() => {
                      addToCart(product);
                      navigate("/cart");
                    }}
                  >
                    Buy Now
                  </button>
                </>
              )}
              {role === "admin" && (
                <button className="btn-delete-product" onClick={() => deleteProduct(product.id)}>
                  Delete
                </button>
              )}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export default Products;