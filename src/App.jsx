import React, { useState } from "react";
import "./App.css";

function App() {
  const [products, setProducts] = useState([
    {
      id: 1,
      name: "Hollow Port",
      desc: "Awesome yellow t-shirt",
      price: 39.11,
      stock: true,
      img: "y.jpg",
    },
    {
      id: 2,
      name: "Circular Sienna",
      desc: "Awesome white t-shirt",
      price: 24.89,
      stock: true,
      img: "w.jpg",
    },
    {
      id: 3,
      name: "Realm Bone",
      desc: "Awesome black t-shirt",
      price: 22.0,
      stock: false,
      img: "b.jpg",
    },
  ]);

  const [darkMode, setDarkMode] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [newProduct, setNewProduct] = useState({
    name: "",
    desc: "",
    price: "",
    stock: true,
    img: "",
  });

  const removeItem = (id) => {
    setProducts(products.filter((product) => product.id !== id));
  };

  const clearAll = () => {
    setProducts([]);
  };

  const handleAddProduct = () => {
    // ✅ تصحيح شرط التحقق
    if (!newProduct.name || !newProduct.price || !newProduct.img) {
      alert("Please fill in all required fields!");
      return;
    }

    const newItem = {
      id: products.length + 1,
      ...newProduct,
      price: parseFloat(newProduct.price),
    };

    setProducts([...products, newItem]);
    setShowModal(false);
    setNewProduct({
      name: "",
      desc: "",
      price: "",
      stock: true,
      img: "",
    });
  };

  return (
    <div className={`wishlist-container ${darkMode ? "dark" : ""}`}>
      <div className="wishlist-header">
        <h1>Your Wishlist</h1>
        <p>There are {products.length} products in this list</p>
        <div className="header-actions">
          <button className="add-product" onClick={() => setShowModal(true)}>
            + Add Product
          </button>
          <button className="remove-all" onClick={clearAll}>
            Remove All
          </button>
          <button className="toggle-theme" onClick={() => setDarkMode(!darkMode)}>
            {darkMode ? "Light Mode" : "Dark Mode"}
          </button>
        </div>
      </div>

      <table className="wishlist-table">
        <thead>
          <tr>
            <th>PRODUCT</th>
            <th>PRICE</th>
            <th>STOCK STATUS</th>
            <th>ACTION</th>
          </tr>
        </thead>
        <tbody>
          {products.map((item) => (
            <tr key={item.id}>
              <td className="product-info">
                <img src={item.img} alt={item.name} />
                <div>
                  <strong>{item.name}</strong>
                  <p>{item.desc}</p>
                </div>
              </td>
              <td>${item.price.toFixed(2)}</td>
              <td>
                {item.stock ? (
                  <span className="in-stock">IN STOCK</span>
                ) : (
                  <span className="out-stock">STOCK OUT</span>
                )}
              </td>
              <td className="action-buttons">
                {item.stock ? (
                  <button className="add-btn">Add to Cart</button>
                ) : (
                  <button className="contact-btn">Contact Us</button>
                )}
                <button className="delete-btn" onClick={() => removeItem(item.id)}>
                  🗑 Remove
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* Modal */}
      {showModal && (
        <div className="modal-overlay">
          <div className="modal">
            <h2>Add New Product</h2>
            <input
              type="text"
              placeholder="Product Name"
              value={newProduct.name}
              onChange={(e) =>
                setNewProduct({ ...newProduct, name: e.target.value })
              }
            />
            <input
              type="text"
              placeholder="Description"
              value={newProduct.desc}
              onChange={(e) =>
                setNewProduct({ ...newProduct, desc: e.target.value })
              }
            />
            <input
              type="number"
              placeholder="Price"
              value={newProduct.price}
              onChange={(e) =>
                setNewProduct({ ...newProduct, price: e.target.value })
              }
            />
            <input
              type="text"
              placeholder="Img URL"
              value={newProduct.img}
              onChange={(e) =>
                setNewProduct({ ...newProduct, img: e.target.value })
              }
            />
            <label>
              <input
                type="checkbox"
                checked={newProduct.stock}
                onChange={(e) =>
                  setNewProduct({ ...newProduct, stock: e.target.checked })
                }
              />
              In Stock
            </label>
            <div className="modal-actions">
              <button className="save-btn" onClick={handleAddProduct}>
                Add
              </button>
              <button className="cancel-btn" onClick={() => setShowModal(false)}>
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;