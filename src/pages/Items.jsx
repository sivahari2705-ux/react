import { useState } from "react";
import "../styles/Items.css";

function Items() {
  const [items, setItems] = useState([]);
  const [itemName, setItemName] = useState("");
  const [itemPrice, setItemPrice] = useState("");

  // Add item
  const addItem = () => {
    if (itemName.trim() === "" || itemPrice.trim() === "") {
      alert("Please fill in all fields");
      return;
    }

    const newItem = {
      id: Date.now(),
      name: itemName,
      price: parseFloat(itemPrice),
      addedAt: new Date().toLocaleDateString(),
    };

    setItems([...items, newItem]);
    setItemName("");
    setItemPrice("");
  };

  // Delete item
  const deleteItem = (id) => {
    setItems(items.filter((item) => item.id !== id));
  };

  // Clear all items
  const clearAllItems = () => {
    if (items.length > 0 && window.confirm("Are you sure you want to delete all items?")) {
      setItems([]);
    }
  };

  const totalPrice = items.reduce((sum, item) => sum + item.price, 0);

  return (
    <section className="page-panel items-page">
      <div className="items-header">
        <h2>My Items</h2>
        <p>Manage your personal item collection - add new items or remove existing ones.</p>
      </div>

      {/* Add Item Form */}
      <div className="add-item-section">
        <h3>Add New Item</h3>
        <div className="add-item-form">
          <input
            type="text"
            placeholder="Item name..."
            value={itemName}
            onChange={(e) => setItemName(e.target.value)}
            className="item-input"
          />
          <input
            type="number"
            placeholder="Price..."
            value={itemPrice}
            onChange={(e) => setItemPrice(e.target.value)}
            className="item-input"
            step="0.01"
            min="0"
          />
          <button onClick={addItem} className="btn-add">
            Add Item
          </button>
        </div>
      </div>

      {/* Items List */}
      <div className="items-section">
        <div className="items-info">
          <h3>Items List ({items.length})</h3>
          {items.length > 0 && (
            <button onClick={clearAllItems} className="btn-clear-all">
              Clear All
            </button>
          )}
        </div>

        {items.length === 0 ? (
          <div className="empty-state">
            <p>No items yet. Add your first item above!</p>
          </div>
        ) : (
          <>
            <div className="items-list">
              {items.map((item) => (
                <div key={item.id} className="item-card">
                  <div className="item-details">
                    <h4 className="item-name">{item.name}</h4>
                    <p className="item-price">${item.price.toFixed(2)}</p>
                    <span className="item-date">Added: {item.addedAt}</span>
                  </div>
                  <button
                    onClick={() => deleteItem(item.id)}
                    className="btn-delete"
                    title="Delete item"
                  >
                    ✕
                  </button>
                </div>
              ))}
            </div>

            {/* Total */}
            <div className="items-total">
              <h3>Total Value</h3>
              <p className="total-amount">${totalPrice.toFixed(2)}</p>
            </div>
          </>
        )}
      </div>
    </section>
  );
}

export default Items;
