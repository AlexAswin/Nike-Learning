import { useState } from "react";
import styles from "./QuantityControl.module.css";

interface qualityControl {
  onQuantityChange: any,
  initialQuantity: number,
  onClick? : () => void

}

export default function QuantityControl({onQuantityChange, initialQuantity, onClick} : qualityControl) {
    const [quantity, setQuantity] = useState(initialQuantity);

    const increaseQuantity = () => {
      const newQty = Math.min(quantity + 1, 5);
      setQuantity(newQty);
      onQuantityChange(newQty); 
    };
  
    const decreaseQuantity = () => {
      const newQty = Math.max(quantity - 1, 1);
      setQuantity(newQty);
      onQuantityChange(newQty);
    };


  return (
    <>
      <div className={styles.wrapper} onClick={onClick}>
        <button onClick={increaseQuantity} ><i className="bi bi-plus"></i></button>
        <input type="text" value={quantity} min= {1} max={5} readOnly/>
        <button onClick={decreaseQuantity}><i className="bi bi-dash"></i></button>
      </div>
    </>
  );
}
