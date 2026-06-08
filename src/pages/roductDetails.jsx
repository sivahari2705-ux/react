import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { getProductById } from "../services/api";

function ProductDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState({});

  useEffect(() => {
    getProductById(id).then((res) => {
      setProduct(res.data);
    });
  }, [id]);

  return (
    <section className="page-panel detail-page">
      <button className="back-button" onClick={() => navigate(-1)}>
        ? Back
      </button>

      <div className="detail-card">
        <img src={product.image} alt={product.title} />

        <div>
          <h2 className="product-detail-title">{product.title}</h2>
          <div className="product-detail-meta">
            <span>
              <strong>${product.price}</strong>
            </span>
            <span>
              <strong>{product.category}</strong>
            </span>
          </div>
          <p className="detail-description">{product.description}</p>
          <span className="product-price">In stock</span>
        </div>
      </div>
    </section>
  );
}

export default ProductDetails;
