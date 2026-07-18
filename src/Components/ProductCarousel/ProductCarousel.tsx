import { useRef } from "react";
import products from "../../json/FreshDrops.json";
import styles from "./ProductCarousel.module.css";
import { useNavigate } from 'react-router-dom';
import ProductCard from "../../Common Components/ProductCard/ProductCard";
import { getImage } from "../../Service/GetImage"


export default function ProductCarousel() {
  const scrollRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: 'left' | 'right') => {
    if (scrollRef.current) {
      const scrollAmount = 320;
      scrollRef.current.scrollBy({
        left: direction === 'left' ? -scrollAmount : scrollAmount,
        behavior: 'smooth',
      });
    }
  };

  const navigate = useNavigate();
  function getProductDetails (productId, category) {
    navigate(`/product/${category}/${productId}`);
  }  

  return (
    <section className={styles.wrapper}>
      <h2>Fresh Drops</h2>

      <div className={styles.carouselContainer}>
        <button className={styles.arrowLeft} onClick={() => scroll('left')}>
          ‹
        </button>

        <div className={styles.carousel} ref={scrollRef}>
          {products.map((product) => (
            <ProductCard
            key={product.id}
            id={product.id}
            name={product.name}
            category={product.category}
            price={product.price}
            imgUrl={getImage(product.imgUrl)}
            onClick={() =>getProductDetails(product.id, 'FreshDrops')}
          />
          ))}
        </div>

        <button className={styles.arrowRight} onClick={() => scroll('right')}>
          ›
        </button>
      </div>
    </section>
  );
}
