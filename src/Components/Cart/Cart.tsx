import { useState, useEffect } from "react";
import styles from "./Cart.module.css";
import { getImage } from "../../Service/GetImage";
import QuantityControl from "../QuantityControl/QuantityControl";

function Cart() {
  const [cart, setCart] = useState([]);
  console.log('hi')

  useEffect(() => {
    console.log('hello')
    const stored = JSON.parse(localStorage.getItem("cartItems")) || [];
    setCart(stored);
  }, []);

  useEffect(() => {
    if (cart.length > 0) {
      localStorage.setItem("cartItems", JSON.stringify(cart));
    }
  }, [cart]);

  const bagTotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const subTotal = bagTotal;
  const youPay = subTotal;

  const handleQuantityChange = (itemIndex, newQuantity) => {
    setCart(prev =>
      prev.map((item, i) =>
        i === itemIndex ? { ...item, quantity: newQuantity } : item
      )
    );
  };

  return (
    <>
      {cart.length > 0 ? (
        <div className={`container ${styles.wrapper}`}>
          <div className={styles.leftContainer}>
            {cart.map((item, i) => (
              <div
                className={styles.itemsWrapper}
                key={`${item.cartId}-${item.selectedSize}`}
                style={{ display: "flex", marginBottom: "1rem", paddingBottom: "1rem" }}
              >
                <img src={getImage(item.imgUrl)} alt={item.name} width="100" />
                <div className={styles.nameContainer}>
                  <div className="d-flex justify-content-between align-items-center">
                    <h2><strong>{item.name}</strong></h2>
                    <h5>₹ {item.price * item.quantity}</h5>
                  </div>
                  <p>{item.category}</p>
                  <p>Size: {item.selectedSize}</p>
                  <QuantityControl
                    initialQuantity={item.quantity}
                    onQuantityChange={(newQty) => handleQuantityChange(i, newQty)}
                  />
                </div>
              </div>
            ))}
          </div>

          <div className={styles.rightContainer}>
            <h2>Summary</h2>
            <div className={styles.summaryBox}>
              <div className="d-flex justify-content-between align-items-center mb-3">
                <span>Bag Total</span><span>₹ {bagTotal}</span>
              </div>
              <div className="d-flex justify-content-between align-items-center mb-3">
                <span>Sub Total</span><span>₹ {subTotal}</span>
              </div>
              <div className="d-flex justify-content-between align-items-center mb-3">
                <span>Shipping Charges</span><span className="text-success">Free</span>
              </div>
              <hr />
              <div className="d-flex justify-content-between align-items-center mb-4">
                <strong>You Pay</strong><strong>₹ {youPay}</strong>
              </div>
              <button className={styles.proceedBtn}>Proceed to Buy</button>
            </div>
          </div>
        </div>
      ) : (
        <div className={styles.emptyCart}>
          <h3>Your bag is empty</h3>
          <p>Looks like you haven't added anything yet.</p>
          <button className={styles.proceedBtn}>Continue Shopping</button>
        </div>
      )}
    </>
  );
}

export default Cart;
