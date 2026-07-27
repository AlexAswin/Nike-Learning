import { useState, useEffect } from "react";
import styles from "./Cart.module.css";
import { getImage } from "../../Service/GetImage";

function Cart() {
  const [cart, setCart] = useState([]);
  const bagTotal = cart.reduce((sum, item) => sum + item.price, 0);
  const subTotal = bagTotal;
  const youPay = subTotal;

  useEffect(() => {
    const stored = JSON.parse(localStorage.getItem("cartItems")) || [];
    setCart(stored);
    console.log(cart);
  }, []);

  return (
    <>
      {cart.length > 0 ? (
        <div className={`container ${styles.wrapper}`}>
          <div className={styles.leftContainer}>
            {cart.map((item, index) => (
              <div
                className={styles.itemsWrapper}
                key={index}
                style={{
                  display: "flex",
                  marginBottom: "1rem",
                  paddingBottom: "1rem",
                }}
              >
                <img src={getImage(item.imgUrl)} alt={item.name} width="100" />
                <div className={styles.nameContainer}>
                  <div className="d-flex justify-content-between align-items-center">
                    <h2>
                      <strong>{item.name}</strong>
                    </h2>
                    <h5>₹ {item.price}</h5>
                  </div>

                  <p>{item.category}</p>
                  <p>Size: {item.selectedSize}</p>
                </div>
              </div>
            ))}
          </div>

          {/* calculate this above the return, or inline like below */}

          <div className={styles.rightContainer}>
            <h2>Summary</h2>

            <div className={styles.summaryBox}>
              <div className="d-flex justify-content-between align-items-center mb-3">
                <span>Bag Total</span>
                <span>₹ {bagTotal}</span>
              </div>

              <div className="d-flex justify-content-between align-items-center mb-3">
                <span>Sub Total</span>
                <span>₹ {subTotal}</span>
              </div>

              <div className="d-flex justify-content-between align-items-center mb-3">
                <span>Shipping Charges</span>
                <span className="text-success">Free</span>
              </div>

              <hr />

              <div className="d-flex justify-content-between align-items-center mb-4">
                <strong>You Pay</strong>
                <strong>₹ {youPay}</strong>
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
