import styles from "./CollectionsLayout.module.css";
import ProductCard from "../ProductCard/ProductCard";
import { getImage } from "../../Service/GetImage";
import { useNavigate } from "react-router-dom";
import SideFilter from "../../Components/SideFilter/SideFilter";
import { useState } from "react";

export default function CollectionLayout({ collections, collectionType }) {
  const [selectedSize, setSelectedSize] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();
  function getProductDetails(id: number, category) {
    navigate(`/product/${category}/${id}`);
  }

  function handleProductFilterBySize(size) {
    setLoading(true);

    setTimeout(() => {
      setSelectedSize(size);
      setLoading(false);
    }, 1000);
  }

  const displayedCollection = selectedSize
    ? collections.filter((product) =>
        product.availableSizes.includes(selectedSize)
      )
    : collections;

  return (
    <>
      <div className={styles.wrapper}>
        <div className={styles.sideFilterContainer}>
          <SideFilter
            width={300}
            filterProductsBySize={handleProductFilterBySize}
          />
        </div>

        <div className={styles.productsContainer}>
          {loading ? (
            <div
              className="d-flex justify-content-center align-items-center"
              style={{ minHeight: "100%", gap: "12px" }}
            >
              <div className="spinner-border spinner-border-sm" role="status">
                <span className="visually-hidden">Loading...</span>
              </div>
              <div className="spinner-grow spinner-grow-sm" role="status">
                <span className="visually-hidden">Loading...</span>
              </div>
            </div>
          ) : displayedCollection.length === 0 ? (
            <div className={styles.emptyMessage}>
              <p>No products found for the selected size.</p>
            </div>
          ) : (
            <div className={`${styles.cardWrapper}`}>
              {displayedCollection.map((collection) => (
                <ProductCard
                  key={collection.id}
                  id={collection.id}
                  name={collection.name}
                  category={collection.category}
                  price={collection.price}
                  cardWidth={"32%"}
                  imgUrl={getImage(collection.imgUrl)}
                  onClick={() =>
                    getProductDetails(collection.id, collectionType)
                  }
                />
              ))}
            </div>
          )}
        </div>
      </div>
    </>
  );
}
