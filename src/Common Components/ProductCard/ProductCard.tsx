import styles from './ProductCard.module.css';

interface ProductCardProps {
  id: number;
  name: string;
  category: string;
  price: number;
  imgUrl ?: string;
  onClick? : (id: number) => void;
  cardWidth? : any;
}

export default function ProductCard({ id, name, category, price, imgUrl, onClick, cardWidth }: ProductCardProps) {
  return (
    <div className={styles.card} onClick={() => onClick(id)} style={{ minWidth: cardWidth ? cardWidth : '30%' }}>
      <img src={imgUrl} alt={name} />
      <h3>{name}</h3>
      <p>{category}</p>
      <p>₹{price.toLocaleString('en-IN')}</p>
    </div>
  );
}