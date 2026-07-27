import { useContext, useState } from "react";
import { useParams } from "react-router-dom";
import styles from "./ProductDetail.module.css";
import Button from "../../Common Components/Button/Button";
import { getImage } from "../../Service/GetImage";

import FreshDrops from "../../json/FreshDrops.json";
import MenCollections from "../../json/MenCollections.json";
import ClassicRemastered from "../../json/ClassicRemastered.json";
import WomenCollections from "../../json/WomenCollections.json";
import { CartContext } from "../../Context/CartContext";

const collections: Record<string, any[]> = {
  FreshDrops,
  MenCollections,
  ClassicRemastered,
  WomenCollections
};

function getProductById(category: string, id: number) {
  const products = collections[category];
  if (!products) console.log('No');
  return products.find((p) => p.id === id);
}

const sizes = [
  "UK 5.5",
  "UK 6 (EU 40)",
  "UK 7",
  "UK 8",
  "UK 9",
  "UK 10",
  "UK 11",
  "UK 12",
];

const RETURN_POLICY =
  "This product is eligible for returns or replacement. Please initiate returns/replacements from the 'My Orders' section in the App within 14 days of delivery. Kindly ensure the product is in its original condition with all tags attached.";

export default function ProductPage() {
  const { category, id } = useParams();
  const product = getProductById(category!, Number(id));

  const [openSection, setOpenSection] = useState<string | null>(null);
  const [selectedSize, setSelectedSize] = useState<string | null>(null);
  const { addToCart } = useContext(CartContext);



  function toggleSection(section: string) {
    setOpenSection((prev) => (prev === section ? null : section));
  }

  if (!product) {
    return <p>Product not found</p>;
  }


  return (
    <div className={`${styles.wrapper} container`}>
      <div className={styles.imageContainer}>
        <img
          src={getImage(product.imgUrl)}
          alt={product.name}
          className={styles.mainImage}
        />
      </div>

      <div className={styles.info}>
        <p className={styles.badge}>Just In</p>
        <h1 className={styles.title}>{product.name}</h1>
        <p className={styles.category}>{product.category}</p>

        <p className={styles.price}>₹{product.price.toLocaleString("en-IN")}</p>
        <p className={styles.taxes}>Inclusive of all taxes</p>

        <div className={styles.sizeHeader}>
          <span>Select Size</span>
          <span className={styles.sizeGuide}>Size Guide</span>
        </div>

        <div className={styles.sizeGrid}>
          {sizes.map((size) => {
            const disabled = !product.availableSizes.includes(size);
            return (
              <button
                key={size}
                disabled={disabled}
                className={`${styles.sizeBtn} ${
                  selectedSize === size ? styles.sizeSelected : ""
                }`}
                onClick={() => setSelectedSize(size)}
              >
                {size}
              </button>
            );
          })}
        </div>

        <div className={styles.btnWrapper}>
          <Button BtnType="Primary"  onClick={() => addToCart(product, selectedSize)}>Add to Bag</Button>
          <Button BtnType="Secondary">Favourite ♡</Button>
        </div>

        <p className={styles.description}>{product.description}</p>

        <div className={styles.accordion}>
          <div className={styles.accordionSection}>
            <button
              className={styles.accordionHeader}
              onClick={() => toggleSection("vendor")}
            >
              Vendor Details
              <span
                className={
                  openSection === "vendor" ? styles.arrowUp : styles.arrowDown
                }
              >
                ▾
              </span>
            </button>

            {openSection === "vendor" && (
              <div className={styles.accordionContent}>
                <p className={styles.label}>Sold By</p>
                <p className={styles.value}>{product.vendorDetails.soldBy}</p>

                <p className={styles.label}>Country Of Origin</p>
                <p className={styles.value}>
                  {product.vendorDetails.countryOfOrigin}
                </p>

                <p className={styles.label}>Name Of Manufacturer</p>
                <p className={styles.value}>
                  {product.vendorDetails.manufacturer}
                </p>

                <p className={styles.label}>Address Of Manufacturer</p>
                <p className={styles.value}>
                  {product.vendorDetails.manufacturerAddress}
                </p>
              </div>
            )}
          </div>

          <div className={styles.accordionSection}>
            <button
              className={styles.accordionHeader}
              onClick={() => toggleSection("returns")}
            >
              Return And Exchange Policy
              <span
                className={
                  openSection === "returns" ? styles.arrowUp : styles.arrowDown
                }
              >
                ▾
              </span>
            </button>

            {openSection === "returns" && (
              <div className={styles.accordionContent}>
                <p className={styles.value}>{RETURN_POLICY}</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}