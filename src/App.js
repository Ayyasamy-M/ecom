import React, { useState, useEffect } from "react";

const productsData = [
  {
    id: 1,
    name: "Men's T-Shirt",
    brand: "Nike",
    price: 25,
    size: "M",
    color: "Black",
    category: "T-Shirts",
    image:
      "https://tse2.mm.bing.net/th/id/OIP.4Dqm2FKqP7dhLJRX2IlpDAHaJE?rs=1&pid=ImgDetMain&o=7&rm=3",
  },
  {
    id: 2,
    name: "Women's T-Shirt",
    brand: "Adidas",
    price: 22,
    size: "S",
    color: "Pink",
    category: "T-Shirts",
    image:
      "https://ts1.mm.bing.net/th?id=OIP.Xqbfg6aZTOez0gDaBwKauAHaJE&pid=15.1",
  },
  {
    id: 3,
    name: "Unisex Hoodie",
    brand: "Puma",
    price: 45,
    size: "L",
    color: "Blue",
    category: "Hoodies",
    image:
      "https://images.puma.com/image/upload/f_auto,q_auto,b_rgb:fafafa,w_750,h_750/global/537974/92/fnd/IND/fmt/png/Uptown-Graphic-Relaxed-Fit-Hoodie",
  },
  {
    id: 4,
    name: "Joggers",
    brand: "Under Armour",
    price: 50,
    size: "M",
    color: "white with yellow",
    category: "Bottoms",
    image:
      "https://image.hm.com/assets/hm/f2/97/f297e49098997b04e6ec1a3a0e65f855df51a56d.jpg?imwidth=1260",
  },
  {
    id: 5,
    name: "Socks",
    brand: "Calvin Klein",
    price: 10,
    size: "One Size",
    color: "Black",
    category: "Accessories",
    image:
      "https://th.bing.com/th/id/OIP.Ywas1FcNQuJ-TCHiM5zuAQHaLW?w=201&h=309&c=7&r=0&o=7&dpr=1.5&pid=1.7&rm=3",
  },
  {
    id: 6,
    name: "Cap",
    brand: "Tommy Hilfiger",
    price: 15,
    size: "Adjustable",
    color: "Red",
    category: "Accessories",
    image:
      "https://th.bing.com/th/id/OIP.iYelNmwrRMrJ1vRNkdVsawHaGS?w=210&h=180&c=7&r=0&o=7&dpr=1.5&pid=1.7&rm=3",
  },
  {
    id: 7,
    name: "Running Shoes",
    brand: "Nike",
    price: 85,
    size: "9",
    color: "Blue",
    category: "Footwear",
    image:
      "https://th.bing.com/th/id/R.15ee2a65f6752b0c038abc06b2e98e79?rik=jRzGJ0tXN8c4VQ&pid=ImgRaw&r=0",
  },
  {
    id: 8,
    name: "Sports Jacket",
    brand: "Adidas",
    price: 75,
    size: "L",
    color: "Black",
    category: "Jackets",
    image:
      "https://tse3.mm.bing.net/th/id/OIP.oRjbgeF9ksBG-zS7uU-FVgHaHa?rs=1&pid=ImgDetMain&o=7&rm=3",
  },
];

const Home = ({ setPage, setSelectedCategory }) => (
  <div style={{ padding: "20px", fontFamily: "Roboto, sans-serif" }}>
    <header
      style={{
        textAlign: "center",
        padding: "80px 0",
        background: "linear-gradient(135deg, #001f3f 0%, #0074D9 100%)",
        borderRadius: "10px",
        color: "white",
        marginBottom: "40px",
      }}>
      <h1 style={{ fontSize: "3rem", margin: "0 0 10px", color: "white" }}>
        Discover Your Next Favorite Style
      </h1>
      <p style={{ fontSize: "1.2rem", color: "rgba(255,255,255,0.8)" }}>
        Explore a wide range of products from top brands, all in one place.
      </p>
      <button
        onClick={() => setPage("products")}
        style={{
          backgroundColor: "#ff5722",
          color: "white",
          border: "none",
          padding: "15px 40px",
          borderRadius: "50px",
          cursor: "pointer",
          fontSize: "1rem",
          fontWeight: "bold",
          marginTop: "20px",
          transition: "all 0.3s ease",
          boxShadow: "0 4px 8px rgba(0,0,0,0.2)",
        }}
        onMouseOver={(e) => {
          e.currentTarget.style.backgroundColor = "#e64a19";
          e.currentTarget.style.transform = "translateY(-2px)";
          e.currentTarget.style.boxShadow = "0 6px 12px rgba(0,0,0,0.3)";
        }}
        onMouseOut={(e) => {
          e.currentTarget.style.backgroundColor = "#ff5722";
          e.currentTarget.style.transform = "translateY(0)";
          e.currentTarget.style.boxShadow = "0 4px 8px rgba(0,0,0,0.2)";
        }}>
        Shop Now
      </button>
    </header>
    <section style={{ margin: "60px 0" }}>
      <h2 style={{ textAlign: "center", marginBottom: "40px", color: "#333" }}>
        Featured Categories
      </h2>
      <div
        style={{
          display: "flex",
          justifyContent: "space-around",
          flexWrap: "wrap",
        }}>
        {["T-Shirts", "Hoodies", "Accessories"].map((category) => (
          <div
            key={category}
            style={{
              textAlign: "center",
              margin: "10px",
              width: "150px",
              cursor: "pointer",
            }}
            onClick={() => {
              setSelectedCategory(category);
              setPage("products");
            }}>
            <div
              style={{
                borderRadius: "50%",
                width: "100px",
                height: "100px",
                objectFit: "cover",
                border: "3px solid #ff5722",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                margin: "0 auto",
                backgroundColor: "#f8f8f8",
                transition: "all 0.3s ease",
              }}
              onMouseOver={(e) => {
                e.currentTarget.style.backgroundColor = "#fff5f0";
                e.currentTarget.style.transform = "scale(1.05)";
              }}
              onMouseOut={(e) => {
                e.currentTarget.style.backgroundColor = "#f8f8f8";
                e.currentTarget.style.transform = "scale(1)";
              }}>
              <span style={{ fontSize: "40px" }}>
                {category === "T-Shirts" && "👕"}
                {category === "Hoodies" && "🧥"}
                {category === "Accessories" && "🧢"}
              </span>
            </div>
            <p style={{ fontWeight: "bold", color: "#555", marginTop: "10px" }}>
              {category}
            </p>
          </div>
        ))}
      </div>
    </section>
    <section
      style={{
        margin: "60px 0",
        backgroundColor: "#fff",
        padding: "40px",
        border: "1px solid #ddd",
        borderRadius: "10px",
        boxShadow: "0 4px 12px rgba(0,0,0,0.05)",
      }}>
      <h2 style={{ textAlign: "center", marginBottom: "30px", color: "#333" }}>
        Deals of the Day
      </h2>
      <div
        style={{ display: "flex", flexWrap: "wrap", justifyContent: "center" }}>
        {productsData.slice(0, 3).map((product) => (
          <div
            key={product.id}
            style={{
              border: "1px solid #eee",
              borderRadius: "10px",
              padding: "20px",
              textAlign: "center",
              margin: "15px",
              width: "280px",
              boxShadow: "0 6px 12px rgba(0,0,0,0.08)",
              transition: "all 0.3s ease",
              position: "relative",
              overflow: "hidden",
            }}
            onMouseOver={(e) => {
              e.currentTarget.style.transform = "translateY(-5px)";
              e.currentTarget.style.boxShadow = "0 10px 20px rgba(0,0,0,0.12)";
            }}
            onMouseOut={(e) => {
              e.currentTarget.style.transform = "translateY(0)";
              e.currentTarget.style.boxShadow = "0 6px 12px rgba(0,0,0,0.08)";
            }}>
            <div
              style={{
                position: "absolute",
                top: "10px",
                right: "10px",
                backgroundColor: "#ff5722",
                color: "white",
                padding: "5px 10px",
                borderRadius: "20px",
                fontSize: "12px",
                fontWeight: "bold",
              }}>
              SALE
            </div>
            <img
              src={product.image}
              alt={product.name}
              style={{
                width: "100%",
                height: "180px",
                objectFit: "cover",
                borderRadius: "8px",
              }}
            />
            <h3 style={{ margin: "15px 0 5px", color: "#333" }}>
              {product.name}
            </h3>
            <p
              style={{ margin: "5px 0", fontWeight: "bold", color: "#ff5722" }}>
              Price: ${product.price}
            </p>
            <p style={{ margin: "5px 0", color: "#888" }}>Special Offer!</p>
            <button
              onClick={() => {
                setPage("products");
              }}
              style={{
                backgroundColor: "#001f3f",
                color: "white",
                border: "none",
                padding: "10px 20px",
                borderRadius: "5px",
                cursor: "pointer",
                marginTop: "15px",
                transition: "background-color 0.3s ease",
              }}
              onMouseOver={(e) =>
                (e.currentTarget.style.backgroundColor = "#003366")
              }
              onMouseOut={(e) =>
                (e.currentTarget.style.backgroundColor = "#001f3f")
              }>
              View Details
            </button>
          </div>
        ))}
      </div>
    </section>
    <section
      style={{
        margin: "60px 0",
        backgroundColor: "#f8f8f8",
        padding: "40px",
        borderRadius: "10px",
        textAlign: "center",
      }}>
      <h2 style={{ marginBottom: "20px", color: "#333" }}>Why Shop With Us?</h2>
      <div
        style={{
          display: "flex",
          justifyContent: "space-around",
          flexWrap: "wrap",
        }}>
        <div style={{ textAlign: "center", margin: "20px", width: "200px" }}>
          <div
            style={{
              fontSize: "40px",
              marginBottom: "15px",
              color: "#ff5722",
            }}>
            🚚
          </div>
          <h3 style={{ color: "#333" }}>Free Shipping</h3>
          <p style={{ color: "#666" }}>On orders over $50</p>
        </div>
        <div style={{ textAlign: "center", margin: "20px", width: "200px" }}>
          <div
            style={{
              fontSize: "40px",
              marginBottom: "15px",
              color: "#ff5722",
            }}>
            ↩️
          </div>
          <h3 style={{ color: "#333" }}>Easy Returns</h3>
          <p style={{ color: "#666" }}>30-day return policy</p>
        </div>
        <div style={{ textAlign: "center", margin: "20px", width: "200px" }}>
          <div
            style={{
              fontSize: "40px",
              marginBottom: "15px",
              color: "#ff5722",
            }}>
            🔒
          </div>
          <h3 style={{ color: "#333" }}>Secure Payment</h3>
          <p style={{ color: "#666" }}>Safe and encrypted</p>
        </div>
        <div style={{ textAlign: "center", margin: "20px", width: "200px" }}>
          <div
            style={{
              fontSize: "40px",
              marginBottom: "15px",
              color: "#ff5722",
            }}>
            📞
          </div>
          <h3 style={{ color: "#333" }}>24/7 Support</h3>
          <p style={{ color: "#666" }}>Dedicated customer service</p>
        </div>
      </div>
    </section>
  </div>
);

const About = () => (
  <div
    style={{
      padding: "40px",
      maxWidth: "900px",
      margin: "auto",
      fontFamily: "Roboto, sans-serif",
    }}>
    <h1
      style={{
        textAlign: "center",
        fontSize: "2.8rem",
        marginBottom: "30px",
        color: "#333",
      }}>
      Our Story
    </h1>
    <p style={{ lineHeight: "1.8", fontSize: "1.1rem", color: "#555" }}>
      Welcome to our store! We are more than just an e-commerce platform; we are
      a community built on the principles of trust, quality, and customer
      obsession. Our journey began with a simple idea: to make high-quality,
      fashionable apparel accessible to everyone, everywhere.
    </p>
    <p
      style={{
        lineHeight: "1.8",
        fontSize: "1.1rem",
        marginTop: "20px",
        color: "#555",
      }}>
      We believe that shopping should be a seamless and enjoyable experience.
      That's why we've curated a diverse collection of products from your
      favorite brands, ensuring that every item meets our high standards for
      style and durability. From the latest trends to timeless classics, we have
      something for every wardrobe.
    </p>
    <h2
      style={{
        textAlign: "center",
        marginTop: "60px",
        marginBottom: "20px",
        fontSize: "2.2rem",
        color: "#333",
      }}>
      Our Core Values
    </h2>
    <ul style={{ listStyleType: "none", padding: "0" }}>
      <li
        style={{
          backgroundColor: "#f9f9f9",
          padding: "20px",
          borderLeft: "5px solid #ff5722",
          marginBottom: "15px",
          borderRadius: "8px",
          boxShadow: "0 2px 5px rgba(0,0,0,0.05)",
        }}>
        <strong style={{ color: "#333" }}>Customer Obsession:</strong> We work
        backward from our customers' needs to deliver the best possible shopping
        experience.
      </li>
      <li
        style={{
          backgroundColor: "#f9f9f9",
          padding: "20px",
          borderLeft: "5px solid #ff5722",
          marginBottom: "15px",
          borderRadius: "8px",
          boxShadow: "0 2px 5px rgba(0,0,0,0.05)",
        }}>
        <strong style={{ color: "#333" }}>Quality Products:</strong> We partner
        with trusted brands to ensure you receive products that are built to
        last.
      </li>
      <li
        style={{
          backgroundColor: "#f9f9f9",
          padding: "20px",
          borderLeft: "5px solid #ff5722",
          marginBottom: "15px",
          borderRadius: "8px",
          boxShadow: "0 2px 5px rgba(0,0,0,0.05)",
        }}>
        <strong style={{ color: "#333" }}>Innovation:</strong> We are constantly
        inventing new ways to improve our service, from fast delivery to
        hassle-free returns.
      </li>
    </ul>
  </div>
);

function App() {
  const [cartItems, setCartItems] = useState([]);
  const [page, setPage] = useState("home");
  const [paymentStatus, setPaymentStatus] = useState(null);
  const [selectedPaymentMethod, setSelectedPaymentMethod] = useState("upi");
  const [isProcessing, setIsProcessing] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [sortOption, setSortOption] = useState("default");
  const [userDetails, setUserDetails] = useState({
    name: "",
    email: "",
    address: "",
    city: "",
    zip: "",
  });
  const [showLogin, setShowLogin] = useState(false);
  const [loginForm, setLoginForm] = useState({ email: "", password: "" });
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [orderHistory, setOrderHistory] = useState([]);

  useEffect(() => {
    const savedCart = localStorage.getItem("cartItems");
    if (savedCart) {
      setCartItems(JSON.parse(savedCart));
    }

    const savedUser = localStorage.getItem("userDetails");
    if (savedUser) {
      setUserDetails(JSON.parse(savedUser));
    }

    const loggedIn = localStorage.getItem("isLoggedIn");
    if (loggedIn) {
      setIsLoggedIn(JSON.parse(loggedIn));
    }
  }, []);

  useEffect(() => {
    localStorage.setItem("cartItems", JSON.stringify(cartItems));
  }, [cartItems]);

  const handleAddToCart = (product) => {
    setCartItems((prevItems) => {
      const existingItem = prevItems.find((item) => item.id === product.id);
      if (existingItem) {
        return prevItems.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      } else {
        return [...prevItems, { ...product, quantity: 1 }];
      }
    });
  };

  const handleBuyNow = (product) => {
    handleAddToCart(product);
    setPage("cart");
  };

  const handleRemoveFromCart = (productId) => {
    setCartItems((prevItems) =>
      prevItems.filter((item) => item.id !== productId)
    );
  };

  const handleUpdateQuantity = (productId, newQuantity) => {
    if (newQuantity < 1) return;

    setCartItems((prevItems) =>
      prevItems.map((item) =>
        item.id === productId ? { ...item, quantity: newQuantity } : item
      )
    );
  };

  const totalCost = cartItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  const shippingCost = totalCost > 50 ? 0 : 5.99;
  const tax = totalCost * 0.08;
  const finalTotal = totalCost + shippingCost + tax;

  const handlePayment = () => {
    setIsProcessing(true);

    setTimeout(() => {
      setPaymentStatus("success");
      const order = {
        id: Date.now(),
        items: [...cartItems],
        total: finalTotal,
        date: new Date().toLocaleDateString(),
        status: "Delivered",
      };
      setOrderHistory((prev) => [...prev, order]);
      setCartItems([]);
      setIsProcessing(false);
    }, 3000);
  };

  const handleLogin = (e) => {
    e.preventDefault();
    setIsLoggedIn(true);
    setShowLogin(false);
    localStorage.setItem("isLoggedIn", JSON.stringify(true));
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    localStorage.setItem("isLoggedIn", JSON.stringify(false));
  };

  const filteredProducts = productsData
    .filter((product) => {
      const matchesSearch =
        product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        product.brand.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesCategory =
        selectedCategory === "All" || product.category === selectedCategory;
      return matchesSearch && matchesCategory;
    })
    .sort((a, b) => {
      if (sortOption === "priceLow") return a.price - b.price;
      if (sortOption === "priceHigh") return b.price - a.price;
      if (sortOption === "name") return a.name.localeCompare(b.name);
      return 0;
    });

  const categories = [
    "All",
    ...new Set(productsData.map((product) => product.category)),
  ];

  const renderProducts = () => (
    <div style={{ padding: "40px", fontFamily: "Roboto, sans-serif" }}>
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: "30px",
          flexWrap: "wrap",
        }}>
        <h1 style={{ color: "#333" }}>Our Products</h1>
        <div style={{ display: "flex", gap: "15px", marginTop: "10px" }}>
          <input
            type="text"
            placeholder="Search products..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            style={{
              padding: "10px 15px",
              border: "1px solid #ddd",
              borderRadius: "5px",
              width: "250px",
            }}
          />
          <select
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            style={{
              padding: "10px 15px",
              border: "1px solid #ddd",
              borderRadius: "5px",
            }}>
            {categories.map((category) => (
              <option key={category} value={category}>
                {category}
              </option>
            ))}
          </select>
          <select
            value={sortOption}
            onChange={(e) => setSortOption(e.target.value)}
            style={{
              padding: "10px 15px",
              border: "1px solid #ddd",
              borderRadius: "5px",
            }}>
            <option value="default">Default Sorting</option>
            <option value="priceLow">Price: Low to High</option>
            <option value="priceHigh">Price: High to Low</option>
            <option value="name">Name: A to Z</option>
          </select>
        </div>
      </div>
      {filteredProducts.length === 0 ? (
        <div style={{ textAlign: "center", padding: "40px" }}>
          <h3 style={{ color: "#666" }}>
            No products found. Try a different search.
          </h3>
        </div>
      ) : (
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            justifyContent: "center",
          }}>
          {filteredProducts.map((product) => (
            <div
              key={product.id}
              style={{
                border: "1px solid #eee",
                borderRadius: "10px",
                padding: "20px",
                textAlign: "center",
                margin: "15px",
                width: "280px",
                boxShadow: "0 6px 12px rgba(0,0,0,0.08)",
                transition: "all 0.3s ease",
                position: "relative",
              }}
              onMouseOver={(e) => {
                e.currentTarget.style.transform = "translateY(-5px)";
                e.currentTarget.style.boxShadow =
                  "0 10px 20px rgba(0,0,0,0.12)";
              }}
              onMouseOut={(e) => {
                e.currentTarget.style.transform = "translateY(0)";
                e.currentTarget.style.boxShadow = "0 6px 12px rgba(0,0,0,0.08)";
              }}>
              <img
                src={product.image}
                alt={product.name}
                style={{
                  width: "100%",
                  height: "250px",
                  objectFit: "cover",
                  borderRadius: "8px",
                }}
              />
              <h3 style={{ margin: "15px 0 5px", color: "#333" }}>
                {product.name}
              </h3>
              <p style={{ margin: "5px 0", color: "#666" }}>
                Brand: {product.brand}
              </p>
              <p
                style={{
                  margin: "5px 0",
                  fontWeight: "bold",
                  color: "#001f3f",
                }}>
                Price: ${product.price}
              </p>
              <p style={{ margin: "5px 0", color: "#666" }}>
                Size: {product.size}
              </p>
              <p style={{ margin: "5px 0", color: "#666" }}>
                Color: {product.color}
              </p>
              <button
                onClick={() => handleAddToCart(product)}
                style={{
                  backgroundColor: "#ff5722",
                  color: "white",
                  border: "none",
                  padding: "12px 25px",
                  borderRadius: "5px",
                  cursor: "pointer",
                  marginTop: "20px",
                  width: "100%",
                  fontSize: "16px",
                  fontWeight: "bold",
                  marginBottom: "10px",
                  transition: "background-color 0.3s ease",
                }}
                onMouseOver={(e) =>
                  (e.currentTarget.style.backgroundColor = "#e64a19")
                }
                onMouseOut={(e) =>
                  (e.currentTarget.style.backgroundColor = "#ff5722")
                }>
                Add to Cart
              </button>
              <button
                onClick={() => handleBuyNow(product)}
                style={{
                  backgroundColor: "#28a745",
                  color: "white",
                  border: "none",
                  padding: "12px 25px",
                  borderRadius: "5px",
                  cursor: "pointer",
                  width: "100%",
                  fontSize: "16px",
                  fontWeight: "bold",
                  transition: "background-color 0.3s ease",
                }}
                onMouseOver={(e) =>
                  (e.currentTarget.style.backgroundColor = "#218838")
                }
                onMouseOut={(e) =>
                  (e.currentTarget.style.backgroundColor = "#28a745")
                }>
                Buy Now
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );

  const renderCartPage = () => (
    <div
      style={{
        padding: "40px",
        fontFamily: "Roboto, sans-serif",
        minHeight: "60vh",
      }}>
      <h1 style={{ textAlign: "center", marginBottom: "40px", color: "#333" }}>
        Shopping Cart
      </h1>
      {cartItems.length === 0 ? (
        <div style={{ textAlign: "center", color: "#666" }}>
          <p style={{ fontSize: "1.2rem", marginBottom: "20px" }}>
            Your cart is empty.
          </p>
          <button
            onClick={() => setPage("products")}
            style={{
              backgroundColor: "#ff5722",
              color: "white",
              border: "none",
              padding: "12px 30px",
              borderRadius: "5px",
              cursor: "pointer",
              fontSize: "1rem",
              fontWeight: "bold",
              transition: "background-color 0.3s ease",
            }}
            onMouseOver={(e) =>
              (e.currentTarget.style.backgroundColor = "#e64a19")
            }
            onMouseOut={(e) =>
              (e.currentTarget.style.backgroundColor = "#ff5722")
            }>
            Continue Shopping
          </button>
        </div>
      ) : (
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
          }}>
          <div style={{ width: "100%", maxWidth: "1000px" }}>
            {cartItems.map((item) => (
              <div
                key={item.id}
                style={{
                  display: "flex",
                  alignItems: "center",
                  border: "1px solid #eee",
                  borderRadius: "10px",
                  padding: "20px",
                  margin: "15px 0",
                  width: "100%",
                  boxShadow: "0 4px 8px rgba(0,0,0,0.05)",
                }}>
                <img
                  src={item.image}
                  alt={item.name}
                  style={{
                    width: "100px",
                    height: "100px",
                    objectFit: "cover",
                    borderRadius: "8px",
                  }}
                />
                <div style={{ marginLeft: "25px", flexGrow: 1 }}>
                  <h3 style={{ margin: 0, color: "#333" }}>{item.name}</h3>
                  <p style={{ margin: "5px 0", color: "#666" }}>
                    Price: ${item.price}
                  </p>
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      margin: "10px 0",
                    }}>
                    <button
                      onClick={() =>
                        handleUpdateQuantity(item.id, item.quantity - 1)
                      }
                      style={{
                        backgroundColor: "#f0f0f0",
                        border: "1px solid #ddd",
                        borderRadius: "4px",
                        width: "30px",
                        height: "30px",
                        cursor: "pointer",
                      }}>
                      -
                    </button>
                    <span style={{ margin: "0 10px", fontWeight: "bold" }}>
                      {item.quantity}
                    </span>
                    <button
                      onClick={() =>
                        handleUpdateQuantity(item.id, item.quantity + 1)
                      }
                      style={{
                        backgroundColor: "#f0f0f0",
                        border: "1px solid #ddd",
                        borderRadius: "4px",
                        width: "30px",
                        height: "30px",
                        cursor: "pointer",
                      }}>
                      +
                    </button>
                  </div>
                </div>
                <div style={{ textAlign: "right" }}>
                  <p
                    style={{
                      fontWeight: "bold",
                      color: "#333",
                      marginBottom: "10px",
                    }}>
                    ${(item.price * item.quantity).toFixed(2)}
                  </p>
                  <button
                    onClick={() => handleRemoveFromCart(item.id)}
                    style={{
                      backgroundColor: "#dc3545",
                      color: "white",
                      border: "none",
                      padding: "8px 15px",
                      borderRadius: "5px",
                      cursor: "pointer",
                      transition: "background-color 0.3s ease",
                    }}
                    onMouseOver={(e) =>
                      (e.currentTarget.style.backgroundColor = "#c82333")
                    }
                    onMouseOut={(e) =>
                      (e.currentTarget.style.backgroundColor = "#dc3545")
                    }>
                    Remove
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div
            style={{
              marginTop: "40px",
              padding: "20px",
              border: "1px solid #eee",
              borderRadius: "10px",
              width: "100%",
              maxWidth: "500px",
              backgroundColor: "#f9f9f9",
            }}>
            <h2 style={{ color: "#333", marginBottom: "20px" }}>
              Order Summary
            </h2>

            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                marginBottom: "10px",
              }}>
              <span>Subtotal:</span>
              <span>${totalCost.toFixed(2)}</span>
            </div>

            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                marginBottom: "10px",
              }}>
              <span>Shipping:</span>
              <span>
                {shippingCost === 0 ? "FREE" : `$${shippingCost.toFixed(2)}`}
              </span>
            </div>

            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                marginBottom: "10px",
              }}>
              <span>Tax:</span>
              <span>${tax.toFixed(2)}</span>
            </div>

            <hr
              style={{
                margin: "15px 0",
                border: "none",
                borderTop: "1px solid #ddd",
              }}
            />

            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                fontWeight: "bold",
                fontSize: "1.2rem",
              }}>
              <span>Total:</span>
              <span>${finalTotal.toFixed(2)}</span>
            </div>

            {totalCost < 50 && (
              <p
                style={{
                  color: "#ff5722",
                  marginTop: "10px",
                  textAlign: "center",
                }}>
                Add ${(50 - totalCost).toFixed(2)} more for free shipping!
              </p>
            )}

            <button
              onClick={() => setPage("payment")}
              style={{
                backgroundColor: "#28a745",
                color: "white",
                border: "none",
                padding: "15px 40px",
                borderRadius: "5px",
                cursor: "pointer",
                marginTop: "20px",
                fontWeight: "bold",
                fontSize: "1rem",
                width: "100%",
                transition: "background-color 0.3s ease",
              }}
              onMouseOver={(e) =>
                (e.currentTarget.style.backgroundColor = "#218838")
              }
              onMouseOut={(e) =>
                (e.currentTarget.style.backgroundColor = "#28a745")
              }>
              Proceed to Checkout
            </button>
          </div>
        </div>
      )}
    </div>
  );

  const renderPaymentPage = () => {
    if (!isLoggedIn) {
      return (
        <div
          style={{
            padding: "40px",
            textAlign: "center",
            fontFamily: "Roboto, sans-serif",
          }}>
          <h2 style={{ color: "#333", marginBottom: "20px" }}>
            Please Login to Continue
          </h2>
          <p style={{ color: "#666", marginBottom: "30px" }}>
            You need to be logged in to complete your purchase.
          </p>
          <button
            onClick={() => setShowLogin(true)}
            style={{
              backgroundColor: "#ff5722",
              color: "white",
              border: "none",
              padding: "12px 30px",
              borderRadius: "5px",
              cursor: "pointer",
              fontSize: "1rem",
              fontWeight: "bold",
              transition: "background-color 0.3s ease",
            }}
            onMouseOver={(e) =>
              (e.currentTarget.style.backgroundColor = "#e64a19")
            }
            onMouseOut={(e) =>
              (e.currentTarget.style.backgroundColor = "#ff5722")
            }>
            Login
          </button>
        </div>
      );
    }

    return (
      <div
        style={{
          padding: "40px",
          maxWidth: "1000px",
          margin: "auto",
          fontFamily: "Roboto, sans-serif",
        }}>
        <h1
          style={{ textAlign: "center", marginBottom: "40px", color: "#333" }}>
          Checkout
        </h1>

        {paymentStatus === "success" ? (
          <div
            style={{
              textAlign: "center",
              padding: "60px",
              border: "2px solid #28a745",
              borderRadius: "10px",
              marginTop: "20px",
              backgroundColor: "#e8f5e9",
            }}>
            <h2 style={{ color: "#28a745", fontSize: "2rem" }}>
              Payment Successful! 🎉
            </h2>
            <p style={{ color: "#666", margin: "20px 0" }}>
              Thank you for your order. Your order number is #{Date.now()}.
            </p>
            <button
              onClick={() => setPage("home")}
              style={{
                backgroundColor: "#001f3f",
                color: "white",
                border: "none",
                padding: "12px 30px",
                borderRadius: "5px",
                cursor: "pointer",
                fontSize: "1rem",
                fontWeight: "bold",
                transition: "background-color 0.3s ease",
              }}
              onMouseOver={(e) =>
                (e.currentTarget.style.backgroundColor = "#003366")
              }
              onMouseOut={(e) =>
                (e.currentTarget.style.backgroundColor = "#001f3f")
              }>
              Continue Shopping
            </button>
          </div>
        ) : isProcessing ? (
          <div
            style={{
              textAlign: "center",
              padding: "60px",
              marginTop: "20px",
              backgroundColor: "#f0f0f0",
              borderRadius: "10px",
            }}>
            <h2>Processing Payment...</h2>
            <div
              style={{
                margin: "30px auto",
                width: "50px",
                height: "50px",
                border: "5px solid #f3f3f3",
                borderTop: "5px solid #001f3f",
                borderRadius: "50%",
                animation: "spin 1s linear infinite",
              }}></div>
            <p style={{ color: "#666" }}>Please do not close this window.</p>
          </div>
        ) : (
          <div style={{ display: "flex", flexWrap: "wrap", gap: "30px" }}>
            <div style={{ flex: "1", minWidth: "300px" }}>
              <h2
                style={{
                  fontSize: "1.5rem",
                  color: "#333",
                  marginBottom: "20px",
                }}>
                Shipping Information
              </h2>

              <div style={{ marginBottom: "20px" }}>
                <label
                  style={{
                    display: "block",
                    marginBottom: "5px",
                    fontWeight: "bold",
                  }}>
                  Full Name
                </label>
                <input
                  type="text"
                  value={userDetails.name}
                  onChange={(e) =>
                    setUserDetails({ ...userDetails, name: e.target.value })
                  }
                  style={{
                    width: "100%",
                    padding: "12px",
                    border: "1px solid #ddd",
                    borderRadius: "5px",
                    boxSizing: "border-box",
                  }}
                  placeholder="Enter your full name"
                />
              </div>

              <div style={{ marginBottom: "20px" }}>
                <label
                  style={{
                    display: "block",
                    marginBottom: "5px",
                    fontWeight: "bold",
                  }}>
                  Email
                </label>
                <input
                  type="email"
                  value={userDetails.email}
                  onChange={(e) =>
                    setUserDetails({ ...userDetails, email: e.target.value })
                  }
                  style={{
                    width: "100%",
                    padding: "12px",
                    border: "1px solid #ddd",
                    borderRadius: "5px",
                    boxSizing: "border-box",
                  }}
                  placeholder="Enter your email"
                />
              </div>

              <div style={{ marginBottom: "20px" }}>
                <label
                  style={{
                    display: "block",
                    marginBottom: "5px",
                    fontWeight: "bold",
                  }}>
                  Address
                </label>
                <input
                  type="text"
                  value={userDetails.address}
                  onChange={(e) =>
                    setUserDetails({ ...userDetails, address: e.target.value })
                  }
                  style={{
                    width: "100%",
                    padding: "12px",
                    border: "1px solid #ddd",
                    borderRadius: "5px",
                    boxSizing: "border-box",
                  }}
                  placeholder="Enter your address"
                />
              </div>

              <div
                style={{ display: "flex", gap: "15px", marginBottom: "20px" }}>
                <div style={{ flex: "1" }}>
                  <label
                    style={{
                      display: "block",
                      marginBottom: "5px",
                      fontWeight: "bold",
                    }}>
                    City
                  </label>
                  <input
                    type="text"
                    value={userDetails.city}
                    onChange={(e) =>
                      setUserDetails({ ...userDetails, city: e.target.value })
                    }
                    style={{
                      width: "100%",
                      padding: "12px",
                      border: "1px solid #ddd",
                      borderRadius: "5px",
                      boxSizing: "border-box",
                    }}
                    placeholder="City"
                  />
                </div>

                <div style={{ width: "100px" }}>
                  <label
                    style={{
                      display: "block",
                      marginBottom: "5px",
                      fontWeight: "bold",
                    }}>
                    ZIP
                  </label>
                  <input
                    type="text"
                    value={userDetails.zip}
                    onChange={(e) =>
                      setUserDetails({ ...userDetails, zip: e.target.value })
                    }
                    style={{
                      width: "100%",
                      padding: "12px",
                      border: "1px solid #ddd",
                      borderRadius: "5px",
                      boxSizing: "border-box",
                    }}
                    placeholder="ZIP"
                  />
                </div>
              </div>

              <h2
                style={{
                  fontSize: "1.5rem",
                  color: "#333",
                  margin: "30px 0 20px",
                }}>
                Payment Method
              </h2>

              <div
                style={{ display: "flex", gap: "15px", marginBottom: "30px" }}>
                <button
                  onClick={() => setSelectedPaymentMethod("upi")}
                  style={{
                    flex: "1",
                    padding: "15px",
                    borderRadius: "5px",
                    cursor: "pointer",
                    fontWeight: "bold",
                    backgroundColor:
                      selectedPaymentMethod === "upi" ? "#001f3f" : "#f0f0f0",
                    color: selectedPaymentMethod === "upi" ? "white" : "#333",
                    border: "1px solid #ddd",
                    transition: "all 0.3s ease",
                  }}>
                  UPI
                </button>
                <button
                  onClick={() => setSelectedPaymentMethod("card")}
                  style={{
                    flex: "1",
                    padding: "15px",
                    borderRadius: "5px",
                    cursor: "pointer",
                    fontWeight: "bold",
                    backgroundColor:
                      selectedPaymentMethod === "card" ? "#001f3f" : "#f0f0f0",
                    color: selectedPaymentMethod === "card" ? "white" : "#333",
                    border: "1px solid #ddd",
                    transition: "all 0.3s ease",
                  }}>
                  Credit Card
                </button>
                <button
                  onClick={() => setSelectedPaymentMethod("cod")}
                  style={{
                    flex: "1",
                    padding: "15px",
                    borderRadius: "5px",
                    cursor: "pointer",
                    fontWeight: "bold",
                    backgroundColor:
                      selectedPaymentMethod === "cod" ? "#001f3f" : "#f0f0f0",
                    color: selectedPaymentMethod === "cod" ? "white" : "#333",
                    border: "1px solid #ddd",
                    transition: "all 0.3s ease",
                  }}>
                  Cash on Delivery
                </button>
              </div>

              {selectedPaymentMethod === "upi" && (
                <div
                  style={{
                    border: "1px solid #ddd",
                    padding: "20px",
                    borderRadius: "5px",
                    marginBottom: "30px",
                  }}>
                  <h3 style={{ color: "#333", marginBottom: "15px" }}>
                    UPI Payment
                  </h3>
                  <div style={{ marginBottom: "15px" }}>
                    <label style={{ display: "block", marginBottom: "5px" }}>
                      UPI ID
                    </label>
                    <input
                      type="text"
                      placeholder="yourname@upi"
                      style={{
                        width: "100%",
                        padding: "12px",
                        border: "1px solid #ddd",
                        borderRadius: "5px",
                        boxSizing: "border-box",
                      }}
                    />
                  </div>
                </div>
              )}

              {selectedPaymentMethod === "card" && (
                <div
                  style={{
                    border: "1px solid #ddd",
                    padding: "20px",
                    borderRadius: "5px",
                    marginBottom: "30px",
                  }}>
                  <h3 style={{ color: "#333", marginBottom: "15px" }}>
                    Card Payment
                  </h3>
                  <div style={{ marginBottom: "15px" }}>
                    <label style={{ display: "block", marginBottom: "5px" }}>
                      Card Number
                    </label>
                    <input
                      type="text"
                      placeholder="1234 5678 9012 3456"
                      style={{
                        width: "100%",
                        padding: "12px",
                        border: "1px solid #ddd",
                        borderRadius: "5px",
                        boxSizing: "border-box",
                      }}
                    />
                  </div>
                  <div
                    style={{
                      display: "flex",
                      gap: "15px",
                      marginBottom: "15px",
                    }}>
                    <div style={{ flex: "1" }}>
                      <label style={{ display: "block", marginBottom: "5px" }}>
                        Expiry Date
                      </label>
                      <input
                        type="text"
                        placeholder="MM/YY"
                        style={{
                          width: "100%",
                          padding: "12px",
                          border: "1px solid #ddd",
                          borderRadius: "5px",
                          boxSizing: "border-box",
                        }}
                      />
                    </div>
                    <div style={{ flex: "1" }}>
                      <label style={{ display: "block", marginBottom: "5px" }}>
                        CVV
                      </label>
                      <input
                        type="text"
                        placeholder="123"
                        style={{
                          width: "100%",
                          padding: "12px",
                          border: "1px solid #ddd",
                          borderRadius: "5px",
                          boxSizing: "border-box",
                        }}
                      />
                    </div>
                  </div>
                </div>
              )}

              {selectedPaymentMethod === "cod" && (
                <div
                  style={{
                    border: "1px solid #ddd",
                    padding: "20px",
                    borderRadius: "5px",
                    marginBottom: "30px",
                    backgroundColor: "#f9f9f9",
                  }}>
                  <h3 style={{ color: "#333", marginBottom: "15px" }}>
                    Cash on Delivery
                  </h3>
                  <p style={{ color: "#666" }}>
                    Pay with cash when your order is delivered.
                  </p>
                </div>
              )}

              <button
                onClick={handlePayment}
                disabled={
                  !userDetails.name ||
                  !userDetails.email ||
                  !userDetails.address
                }
                style={{
                  backgroundColor:
                    !userDetails.name ||
                    !userDetails.email ||
                    !userDetails.address
                      ? "#ccc"
                      : "#28a745",
                  color: "white",
                  border: "none",
                  padding: "15px 30px",
                  borderRadius: "5px",
                  cursor:
                    !userDetails.name ||
                    !userDetails.email ||
                    !userDetails.address
                      ? "not-allowed"
                      : "pointer",
                  fontWeight: "bold",
                  fontSize: "1rem",
                  width: "100%",
                  transition: "background-color 0.3s ease",
                }}
                onMouseOver={(e) => {
                  if (
                    userDetails.name &&
                    userDetails.email &&
                    userDetails.address
                  ) {
                    e.currentTarget.style.backgroundColor = "#218838";
                  }
                }}
                onMouseOut={(e) => {
                  if (
                    userDetails.name &&
                    userDetails.email &&
                    userDetails.address
                  ) {
                    e.currentTarget.style.backgroundColor = "#28a745";
                  }
                }}>
                Place Order
              </button>
            </div>

            <div style={{ width: "300px" }}>
              <div
                style={{
                  padding: "20px",
                  border: "1px solid #eee",
                  borderRadius: "5px",
                  backgroundColor: "#f9f9f9",
                }}>
                <h3 style={{ color: "#333", marginBottom: "15px" }}>
                  Order Summary
                </h3>

                {cartItems.map((item) => (
                  <div
                    key={item.id}
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      marginBottom: "10px",
                    }}>
                    <span>
                      {item.name} x{item.quantity}
                    </span>
                    <span>${(item.price * item.quantity).toFixed(2)}</span>
                  </div>
                ))}

                <hr
                  style={{
                    margin: "15px 0",
                    border: "none",
                    borderTop: "1px solid #ddd",
                  }}
                />

                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    marginBottom: "8px",
                  }}>
                  <span>Subtotal:</span>
                  <span>${totalCost.toFixed(2)}</span>
                </div>

                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    marginBottom: "8px",
                  }}>
                  <span>Shipping:</span>
                  <span>
                    {shippingCost === 0
                      ? "FREE"
                      : `$${shippingCost.toFixed(2)}`}
                  </span>
                </div>

                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    marginBottom: "8px",
                  }}>
                  <span>Tax:</span>
                  <span>${tax.toFixed(2)}</span>
                </div>

                <hr
                  style={{
                    margin: "15px 0",
                    border: "none",
                    borderTop: "1px solid #ddd",
                  }}
                />

                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    fontWeight: "bold",
                  }}>
                  <span>Total:</span>
                  <span>${finalTotal.toFixed(2)}</span>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    );
  };

  const renderLoginModal = () => (
    <div
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        backgroundColor: "rgba(0,0,0,0.5)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        zIndex: 1000,
      }}>
      <div
        style={{
          backgroundColor: "white",
          padding: "30px",
          borderRadius: "10px",
          width: "100%",
          maxWidth: "400px",
        }}>
        <h2
          style={{ textAlign: "center", marginBottom: "20px", color: "#333" }}>
          Login
        </h2>
        <form onSubmit={handleLogin}>
          <div style={{ marginBottom: "15px" }}>
            <label
              style={{
                display: "block",
                marginBottom: "5px",
                fontWeight: "bold",
              }}>
              Email
            </label>
            <input
              type="email"
              value={loginForm.email}
              onChange={(e) =>
                setLoginForm({ ...loginForm, email: e.target.value })
              }
              style={{
                width: "100%",
                padding: "10px",
                border: "1px solid #ddd",
                borderRadius: "5px",
                boxSizing: "border-box",
              }}
              required
            />
          </div>
          <div style={{ marginBottom: "20px" }}>
            <label
              style={{
                display: "block",
                marginBottom: "5px",
                fontWeight: "bold",
              }}>
              Password
            </label>
            <input
              type="password"
              value={loginForm.password}
              onChange={(e) =>
                setLoginForm({ ...loginForm, password: e.target.value })
              }
              style={{
                width: "100%",
                padding: "10px",
                border: "1px solid #ddd",
                borderRadius: "5px",
                boxSizing: "border-box",
              }}
              required
            />
          </div>
          <button
            type="submit"
            style={{
              backgroundColor: "#ff5722",
              color: "white",
              border: "none",
              padding: "12px 20px",
              borderRadius: "5px",
              cursor: "pointer",
              width: "100%",
              fontWeight: "bold",
              transition: "background-color 0.3s ease",
            }}
            onMouseOver={(e) =>
              (e.currentTarget.style.backgroundColor = "#e64a19")
            }
            onMouseOut={(e) =>
              (e.currentTarget.style.backgroundColor = "#ff5722")
            }>
            Login
          </button>
        </form>
        <button
          onClick={() => setShowLogin(false)}
          style={{
            backgroundColor: "transparent",
            color: "#666",
            border: "none",
            padding: "10px",
            cursor: "pointer",
            width: "100%",
            marginTop: "15px",
          }}>
          Cancel
        </button>
      </div>
    </div>
  );

  const renderPage = () => {
    switch (page) {
      case "home":
        return (
          <Home setPage={setPage} setSelectedCategory={setSelectedCategory} />
        );
      case "products":
        return renderProducts();
      case "cart":
        return renderCartPage();
      case "payment":
        return renderPaymentPage();
      case "about":
        return <About />;
      default:
        return (
          <Home setPage={setPage} setSelectedCategory={setSelectedCategory} />
        );
    }
  };

  return (
    <div
      style={{
        fontFamily: "Roboto, sans-serif",
        minHeight: "100vh",
        backgroundColor: "#f8f8f8",
      }}>
      <nav
        style={{
          backgroundColor: "#001f3f",
          color: "white",
          padding: "15px 40px",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          boxShadow: "0 2px 10px rgba(0,0,0,0.1)",
          position: "sticky",
          top: 0,
          zIndex: 100,
        }}>
        <div style={{ display: "flex", alignItems: "center" }}>
          <button
            onClick={() => setPage("home")}
            style={{
              background: "none",
              border: "none",
              color: "white",
              textDecoration: "none",
              fontSize: "28px",
              fontWeight: "bold",
              marginRight: "30px",
              cursor: "pointer",
              transition: "color 0.3s ease",
            }}
            onMouseOver={(e) => (e.currentTarget.style.color = "#ff5722")}
            onMouseOut={(e) => (e.currentTarget.style.color = "white")}>
            E-commerce
          </button>
          <ul style={{ listStyleType: "none", margin: 0, padding: 0 }}>
            <li style={{ display: "inline", marginRight: "20px" }}>
              <button
                onClick={() => setPage("products")}
                style={{
                  background: "none",
                  border: "none",
                  color: "white",
                  cursor: "pointer",
                  fontSize: "16px",
                  transition: "color 0.3s ease",
                }}
                onMouseOver={(e) => (e.currentTarget.style.color = "#ff5722")}
                onMouseOut={(e) => (e.currentTarget.style.color = "white")}>
                Products
              </button>
            </li>
            <li style={{ display: "inline", marginRight: "20px" }}>
              <button
                onClick={() => setPage("about")}
                style={{
                  background: "none",
                  border: "none",
                  color: "white",
                  cursor: "pointer",
                  fontSize: "16px",
                  transition: "color 0.3s ease",
                }}
                onMouseOver={(e) => (e.currentTarget.style.color = "#ff5722")}
                onMouseOut={(e) => (e.currentTarget.style.color = "white")}>
                About
              </button>
            </li>
          </ul>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: "15px" }}>
          {isLoggedIn ? (
            <button
              onClick={handleLogout}
              style={{
                background: "none",
                border: "none",
                color: "white",
                cursor: "pointer",
                fontSize: "16px",
                transition: "color 0.3s ease",
              }}
              onMouseOver={(e) => (e.currentTarget.style.color = "#ff5722")}
              onMouseOut={(e) => (e.currentTarget.style.color = "white")}>
              Logout
            </button>
          ) : (
            <button
              onClick={() => setShowLogin(true)}
              style={{
                background: "none",
                border: "none",
                color: "white",
                cursor: "pointer",
                fontSize: "16px",
                transition: "color 0.3s ease",
              }}
              onMouseOver={(e) => (e.currentTarget.style.color = "#ff5722")}
              onMouseOut={(e) => (e.currentTarget.style.color = "white")}>
              Login
            </button>
          )}
          <button
            onClick={() => setPage("cart")}
            style={{
              backgroundColor: "#ff5722",
              color: "white",
              border: "none",
              padding: "10px 20px",
              borderRadius: "5px",
              cursor: "pointer",
              fontWeight: "bold",
              transition: "background-color 0.3s ease",
              display: "flex",
              alignItems: "center",
              gap: "8px",
            }}
            onMouseOver={(e) =>
              (e.currentTarget.style.backgroundColor = "#e64a19")
            }
            onMouseOut={(e) =>
              (e.currentTarget.style.backgroundColor = "#ff5722")
            }>
            <span>🛒</span>
            <span>
              Cart (
              {cartItems.reduce((total, item) => total + item.quantity, 0)})
            </span>
          </button>
        </div>
      </nav>
      {renderPage()}
      {showLogin && renderLoginModal()}

      <footer
        style={{
          backgroundColor: "#001f3f",
          color: "white",
          padding: "40px",
          marginTop: "60px",
        }}>
        <div
          style={{
            display: "flex",
            justifyContent: "space-around",
            flexWrap: "wrap",
            maxWidth: "1200px",
            margin: "0 auto",
          }}>
          <div style={{ margin: "20px", minWidth: "200px" }}>
            <h3 style={{ color: "#ff5722", marginBottom: "15px" }}>
              E-commerce
            </h3>
            <p style={{ lineHeight: "1.6", color: "#ccc" }}>
              Your one-stop shop for all your fashion needs. Quality products at
              affordable prices.
            </p>
          </div>
          <div style={{ margin: "20px", minWidth: "200px" }}>
            <h3 style={{ color: "#ff5722", marginBottom: "15px" }}>
              Quick Links
            </h3>
            <ul style={{ listStyle: "none", padding: 0 }}>
              <li style={{ marginBottom: "8px" }}>
                <button
                  onClick={() => setPage("home")}
                  style={{
                    background: "none",
                    border: "none",
                    color: "#ccc",
                    cursor: "pointer",
                  }}>
                  Home
                </button>
              </li>
              <li style={{ marginBottom: "8px" }}>
                <button
                  onClick={() => setPage("products")}
                  style={{
                    background: "none",
                    border: "none",
                    color: "#ccc",
                    cursor: "pointer",
                  }}>
                  Products
                </button>
              </li>
              <li style={{ marginBottom: "8px" }}>
                <button
                  onClick={() => setPage("about")}
                  style={{
                    background: "none",
                    border: "none",
                    color: "#ccc",
                    cursor: "pointer",
                  }}>
                  About Us
                </button>
              </li>
            </ul>
          </div>
          <div style={{ margin: "20px", minWidth: "200px" }}>
            <h3 style={{ color: "#ff5722", marginBottom: "15px" }}>
              Contact Us
            </h3>
            <p style={{ color: "#ccc", marginBottom: "8px" }}>
              📞 +1 234 567 8900
            </p>
            <p style={{ color: "#ccc", marginBottom: "8px" }}>
              ✉️ support@ecommerce.com
            </p>
            <p style={{ color: "#ccc" }}>🏠 123 Commerce St, Business City</p>
          </div>
        </div>
        <div
          style={{
            textAlign: "center",
            marginTop: "30px",
            paddingTop: "20px",
            borderTop: "1px solid #003366",
          }}>
          <p style={{ color: "#ccc" }}>
            © 2023 E-commerce Store. All rights reserved.
          </p>
        </div>
      </footer>

      <style>
        {`
          @keyframes spin {
            0% { transform: rotate(0deg); }
            100% { transform: rotate(360deg); }
          }
        `}
      </style>
    </div>
  );
}

export default App;
