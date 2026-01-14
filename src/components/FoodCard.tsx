import React from 'react';

interface FoodCardProps {
  image: string;
  name: string;
  price: number;
  rating?: number;
  isSpicy?: boolean;
  onAddToCart?: () => void;
}

const FoodCard: React.FC<FoodCardProps> = ({
  image,
  name,
  price,
  rating = 0,
  isSpicy = false,
  onAddToCart,
}) => {
  return (
    <div style={styles.card}>
      <img src={image} alt={name} style={styles.image} />

      <div style={styles.content}>
        <h3 style={styles.name}>{name}</h3>

        {isSpicy && <span style={styles.badge}>🌶 Spicy</span>}

        <p style={styles.rating}>⭐ {rating.toFixed(1)}</p>

        <div style={styles.footer}>
          <span style={styles.price}>₹{price}</span>
          <button style={styles.button} onClick={onAddToCart}>
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
};

export default FoodCard;

const styles: { [key: string]: React.CSSProperties } = {
  card: {
    width: '260px',
    border: '1px solid #eee',
    borderRadius: '12px',
    overflow: 'hidden',
    fontFamily: 'sans-serif',
    boxShadow: '0 4px 12px rgba(0,0,0,0.08)',
  },
  image: {
    width: '100%',
    height: '160px',
    objectFit: 'cover',
  },
  content: {
    padding: '12px',
  },
  name: {
    margin: '0 0 6px',
  },
  badge: {
    fontSize: '12px',
    color: '#d32f2f',
  },
  rating: {
    margin: '6px 0',
    fontSize: '14px',
  },
  footer: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  price: {
    fontWeight: 'bold',
  },
  button: {
    padding: '6px 10px',
    borderRadius: '6px',
    border: 'none',
    backgroundColor: '#ff5722',
    color: '#fff',
    cursor: 'pointer',
  },
};
