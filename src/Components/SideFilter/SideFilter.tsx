import { useState } from "react";
import styles from "./SideFilter.module.css";

interface SideFilterProps {
  width ? : number;
  filterProductsBySize ? : any
}

function SideFilter( {width, filterProductsBySize} : SideFilterProps) {
  const [isOpen, setIsOpen] = useState(false);

  const sizes = ["UK 6", "UK 7", "UK 8", "UK 9", "UK 10"];

  return (
    <div className={styles.wrapper}>
    <aside className={styles.sideFilter} style={{ width: width ? width : '30%' }}>
    <h3>Filters</h3>
      <div className={styles.accordionItem}>
        <button
          className={styles.accordionHeader}
          onClick={() => setIsOpen(!isOpen)}
        >
          <span>Size</span>
          <span>{isOpen ? "−" : "+"}</span>
        </button>

        {isOpen && (
          <div className={styles.accordionContent}>
            <div className={styles.sizeContainer}>
              {sizes.map((size) => (
                <button key={size} className={styles.sizeBtn} onClick={() => filterProductsBySize(size)}>
                  {size}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    </aside>
    </div>

  );
}

export default SideFilter;