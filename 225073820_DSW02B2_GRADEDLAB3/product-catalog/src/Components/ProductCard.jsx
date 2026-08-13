function ProductCard({ product }) {

  return (
    <div className="product-card">

      <img
        src={product.image}
        alt={product.title}
      />

      <h2>{product.title}</h2>

      <p className="price">
        R{product.price}
      </p>

      <p className="category">
        {product.category}
      </p>

    </div>
  );
}

export default ProductCard;