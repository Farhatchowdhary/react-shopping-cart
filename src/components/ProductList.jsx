import { useState } from "react";
import "./ProductList.css";

const products = [
  {
    name: "Laptop",
    price: 900,
    category: "Electronics",
    id: 1,
  },
  {
    name: "Headphones",
    price: 100,
    category: "Electronics",
    id: 2,
  },
  {
    name: "Keyboard",
    price: 50,
    category: "Accessories",
    id: 3,
  },
  {
    name: "Mouse",
    price: 25,
    category: "Accessories",
    id: 4,
  },
  {
    name: "Monitor",
    price: 250,
    category: "Electronics",
    id: 5,
  },
  {
    name: "Desk Lamp",
    price: 40,
    category: "Home",
    id: 6,
  },
];

function ProductList() {
  const [cart, setCart] = useState([]);
  const [searchBox, setSearchBox] = useState("");
  const [selectedCustomer, setSelectedCustomer] = useState("All");

  function clearCart() {
    setCart([]);
  }

  function addToCart(product) {
    const existingProduct = cart.find((item) => {
      return item.id === product.id;
    });
    if (!existingProduct) {
      return setCart([...cart, { ...product, quantity: 1 }]);
    } else {
      const updatedCart = cart.map((item) => {
        if (item.id === product.id) {
          return { ...item, quantity: item.quantity + 1 };
        } else {
          return item;
        }
      });
      setCart(updatedCart);
    }
  }

  function increase(id) {
    const updatedCart = cart.map((item) => {
      if (item.id === id) {
        return { ...item, quantity: item.quantity + 1 };
      } else {
        return item;
      }
    });
    setCart(updatedCart);
  }

  function decrease(id) {
    const updatedCart = cart.map((item) => {
      if (item.id === id && item.quantity > 1) {
        return { ...item, quantity: item.quantity - 1 };
      } else {
        return item;
      }
    });
    setCart(updatedCart);
  }

  function removeItem(id) {
    const updatedCart = cart.filter((item) => {
      return item.id !== id;
    });
    setCart(updatedCart);
  }

  const searchArray = products.filter((product) => {
    return product.name.toLowerCase().includes(searchBox.toLowerCase());
  });
  searchArray.length;

  const filteredProducts = searchArray.filter((product) => {
    if (product.category === selectedCustomer || selectedCustomer === "All") {
      return true;
    }
  });

  const productsArray = filteredProducts.map((product) => {
    return (
      <div className="product-card-1" key={product.id}>
        <p>
          {product.name} - {product.price} - {product.category} - {product.id}
        </p>

        <button onClick={() => addToCart(product)}>Add to Cart</button>
      </div>
    );
  });

  const cartArray = cart.map((item) => {
    return (
      <div key={item.id}>
        {item.name} - {item.price} - {item.quantity} -{" "}
        {<button onClick={() => increase(item.id)}>+</button>}
        {<button onClick={() => decrease(item.id)}>-</button>}
        {<button onClick={() => removeItem(item.id)}>Remove</button>}{" "}
        {item.price * item.quantity}
      </div>
    );
  });

  const cartTotal = cart.reduce((total, item) => {
    return total + item.price * item.quantity;
  }, 0);

  const totalItems = cart.reduce((total, item) => {
    return total + item.quantity;
  }, 0);

  return (
    <div>
      <h1>Product Display</h1>
      <input
        onChange={(e) => setSearchBox(e.target.value)}
        type="text"
        placeholder="Search here"
        value={searchBox}
      />

      <select
        value={selectedCustomer}
        onChange={(e) => setSelectedCustomer(e.target.value)}>
        <option value="All">All</option>
        <option value="Electronics">Electronics</option>
        <option value="Accessories">Accessories</option>
        <option value="Home">Home</option>
      </select>
      {searchArray.length === 0 ? "No products found" : null}
      <div className="products-container">{productsArray}</div>
      <h1>My Shopping Cart</h1>

      <div className="shopping-cart">{cartArray}</div>
      {cart.length === 0 ? "No items in your shopping cart." : null}
      <p>Cart count: {cart.length}</p>
      {<button onClick={() => clearCart()}>Clear Cart</button>}
      <p>Total Items: {totalItems}</p>
      <p>Cart Total: {cartTotal}</p>
    </div>
  );
}

export default ProductList;
