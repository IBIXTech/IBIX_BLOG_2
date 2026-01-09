import "./Products.css";

const productsList = [
  {
    id: 1,
    title: "Product Name",
    price: 0,
    description: "Product description",
    category: "product category",
    image: "https://pngimg.com/d/shopping_cart_PNG7.png",
    rating: {
      rate: 0,
      count: 0,
    },
  },
  {
    id: 1,
    title: "Product Name",
    price: 0,
    description: "Product description",
    category: "product category",
    image: "https://pngimg.com/d/shopping_cart_PNG7.png",
    rating: {
      rate: 0,
      count: 0,
    },
  },
  {
    id: 1,
    title: "Product Name",
    price: 0,
    description: "Product description",
    category: "product category",
    image: "https://pngimg.com/d/shopping_cart_PNG7.png",
    rating: {
      rate: 0,
      count: 0,
    },
  },
  {
    id: 1,
    title: "Product Name",
    price: 0,
    description: "Product description",
    category: "product category",
    image: "https://pngimg.com/d/shopping_cart_PNG7.png",
    rating: {
      rate: 0,
      count: 0,
    },
  },
  {
    id: 1,
    title: "Product Name",
    price: 0,
    description: "Product description",
    category: "product category",
    image: "https://pngimg.com/d/shopping_cart_PNG7.png",
    rating: {
      rate: 0,
      count: 0,
    },
  },
];

const Products = () => {
  return (
    <div className="products-container">
      {productsList.map((item) => (
        <div className="product-card" key={item.id}>
          <div className="product-image">
            <img src={item.image} alt={item.title} />
          </div>

          <div className="product-info">
            <h3 className="product-title">{item.title}</h3>
            <p className="product-category">{item.category}</p>

            <div className="product-rating">
              ⭐ {item.rating.rate} ({item.rating.count})
            </div>

            <p className="product-price">₹ {item.price}</p>

            <button className="product-btn">Add to Cart</button>
          </div>
        </div>
      ))}
    </div>
  );
};

export default Products;
