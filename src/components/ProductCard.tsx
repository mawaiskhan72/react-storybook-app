import React from 'react';

interface ProductCardProps {
  image: string;
  name: string;
  price: number;
  originalPrice?: number;
  isNew?: boolean;
  colors?: string[];
}

const ProductCard: React.FC<ProductCardProps> = ({
  image,
  name,
  price,
  originalPrice,
  isNew = false,
  colors = [],
}) => {
  return (
    <div style={styles.card}>
      <div style={styles.imageWrapper}>
        {isNew && <span style={styles.badge}>NEW</span>}
        <img src={image} alt={name} style={styles.image} />
      </div>

      <div style={styles.content}>
        <h3 style={styles.name}>{name}</h3>

        <div style={styles.priceRow}>
          <span style={styles.price}>₹{price}</span>
          {originalPrice && (
            <span style={styles.originalPrice}>₹{originalPrice}</span>
          )}
        </div>

        <div style={styles.colors}>
          {colors.map((color) => (
            <span
              key={color}
              style={{ ...styles.colorDot, backgroundColor: color }}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default ProductCard;

const styles: { [key: string]: React.CSSProperties } = {
  card: {
    width: '260px',
    border: '1px solid #e0e0e0',
    borderRadius: '12px',
    overflow: 'hidden',
    fontFamily: 'sans-serif',
  },
  imageWrapper: {
    position: 'relative',
  },
  badge: {
    position: 'absolute',
    top: '10px',
    left: '10px',
    background: '#000',
    color: '#fff',
    padding: '4px 8px',
    fontSize: '12px',
    borderRadius: '4px',
  },
  image: {
    width: '100%',
    height: '280px',
    objectFit: 'cover',
  },
  content: {
    padding: '12px',
  },
  name: {
    margin: '0 0 6px',
  },
  priceRow: {
    display: 'flex',
    gap: '8px',
    alignItems: 'center',
  },
  price: {
    fontWeight: 'bold',
  },
  originalPrice: {
    textDecoration: 'line-through',
    color: '#999',
    fontSize: '14px',
  },
  colors: {
    display: 'flex',
    gap: '6px',
    marginTop: '8px',
  },
  colorDot: {
    width: '14px',
    height: '14px',
    borderRadius: '50%',
    border: '1px solid #ccc',
  },
};
