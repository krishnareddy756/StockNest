import React, { useState, useContext } from "react";
import axios from "axios";
import GeneralContext from "./GeneralContext";
import "./BuyActionWindow.css";

const BuyActionWindow = ({ uid }) => {
  const [stockQuantity, setStockQuantity] = useState(1);
  const [stockPrice, setStockPrice] = useState(0.0);
  const [isLoading, setIsLoading] = useState(false);
  
  const { closeBuyWindow } = useContext(GeneralContext);
  
  console.log("BuyActionWindow rendered with uid:", uid); // Debug log
  console.log("Context closeBuyWindow function:", closeBuyWindow); // Debug log

  const handleBuyClick = async () => {
    console.log("Buy button clicked!"); // Debug log
    console.log("Stock data:", { uid, stockQuantity, stockPrice }); // Debug log
    
    if (!uid) {
      alert("No stock selected!");
      return;
    }
    
    if (!stockPrice || stockPrice <= 0) {
      alert("Please enter a valid price!");
      return;
    }
    
    try {
      setIsLoading(true);
      const orderData = {
        name: uid,
        qty: parseInt(stockQuantity),
        price: parseFloat(stockPrice),
        mode: "BUY",
      };
      
      console.log("Sending order data:", orderData); // Debug log
      
      const response = await axios.post("http://localhost:3002/newOrder", orderData);
      console.log("Order placed successfully:", response.data);
      alert("Order placed successfully!");
      closeBuyWindow();
    } catch (error) {
      console.error("Error placing order:", error);
      if (error.response) {
        console.error("Server response:", error.response.data);
        alert(`Failed to place order: ${error.response.data || error.message}`);
      } else if (error.request) {
        console.error("No response received");
        alert("Failed to connect to server. Please check if the backend is running.");
      } else {
        console.error("Error setting up request:", error.message);
        alert("An error occurred while placing the order.");
      }
    } finally {
      setIsLoading(false);
    }
  };

  const handleCancelClick = () => {
    console.log("Cancel button clicked!"); // Debug log
    closeBuyWindow();
  };
  return (
    <div className="container" id="buy-window" draggable="true">
      {" "}
      <div className="regular-order">
        {" "}
        <div className="inputs">
          {" "}
          <fieldset>
            {" "}
            <legend>Qty.</legend>{" "}
            <input
              type="number"
              name="qty"
              id="qty"
              onChange={(e) => setStockQuantity(e.target.value)}
              value={stockQuantity}
            />{" "}
          </fieldset>{" "}
          <fieldset>
            {" "}
            <legend>Price</legend>{" "}
            <input
              type="number"
              name="price"
              id="price"
              step="0.05"
              onChange={(e) => setStockPrice(e.target.value)}
              value={stockPrice}
            />{" "}
          </fieldset>{" "}
        </div>{" "}
      </div>{" "}
      <div className="buttons">
        <span>Margin required ₹140.65</span>
        <div>
          <button 
            className="btn btn-blue" 
            onClick={handleBuyClick}
            disabled={isLoading}
          >
            {isLoading ? "Processing..." : "Buy"}
          </button>
          <button 
            className="btn btn-grey" 
            onClick={handleCancelClick}
            disabled={isLoading}
          >
            Cancel
          </button>
        </div>
      </div>{" "}
    </div>
  );
};
export default BuyActionWindow;
