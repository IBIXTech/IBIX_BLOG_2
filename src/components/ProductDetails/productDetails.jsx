import "./productDetails.css";

const product = {
  id: 1,
  title: "Product Title",
  price: 0,
  description: "Project Description Here!",
  category: "men's clothing",
  image: "https://pngimg.com/d/shopping_cart_PNG7.png",
  rating: {
    rate: 0,
    count: 0,
  },
};

const ProductDetails = () => {
  return (
    <div className="product-details-container">
      <div className="product-details-card">
        <div className="product-details-image">
          <img src={product.image} alt={product.title} />
        </div>

        <div className="product-details-info">
          <h1 className="product-details-title">{product.title}</h1>
          <p className="product-details-category">
            Category: {product.category}
          </p>

          <div className="product-details-rating">
            ⭐ {product.rating.rate} / 5 ({product.rating.count} reviews)
          </div>

          <p className="product-details-price">₹ {product.price}</p>

          <p className="product-details-description">{product.description}</p>

          <div className="product-details-actions">
            <button className="add-to-cart-btn">Add to Cart</button>
            <button className="buy-now-btn">Buy Now</button>
          </div>
        </div>
      </div>
    </div>
  );
};
export default ProductDetails;
