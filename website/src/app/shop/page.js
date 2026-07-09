import styles from './shop.module.css';

export default function Shop() {
  const products = [
    {
      id: 1,
      name: "Premium Bag-Protected Kesar Box",
      weight: "10 kg",
      tag: "Best Seller",
      description: "Every mango is individually protected with fruit bags during growth. Better appearance, fewer blemishes, and superior quality.",
      features: [
        "Naturally grown without chemical pesticides",
        "Premium export-quality selection",
        "Hand-harvested at peak maturity"
      ]
    },
    {
      id: 2,
      name: "Classic Kesar Mango Box",
      weight: "10 kg",
      description: "Naturally grown Kesar mangoes. Same orchard and natural farming practices. Excellent taste and freshness.",
      features: [
        "Naturally grown Kesar mangoes",
        "Great value for families",
        "Farm fresh directly from the orchard"
      ]
    },
    {
      id: 3,
      name: "Signature Handpicked Collection",
      weight: "12 Mangoes",
      tag: "Limited Reserve",
      description: "Only the finest hand-selected Kesar mangoes. Chosen for exceptional size, shape, color, aroma, and quality.",
      features: [
        "Premium gift box packaging",
        "Perfect for gifting",
        "The very best of our harvest"
      ]
    }
  ];

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <h1 className="fade-in">The Harvest Collection</h1>
        <p className="fade-in-slow">Picked only when nature says they're ready.</p>
      </div>

      <div className={styles.products}>
        {products.map(product => (
          <div key={product.id} className={styles.productCard}>
            {product.tag && <div className={styles.tag}>{product.tag}</div>}
            <h2>{product.name}</h2>
            <div className={styles.weight}>{product.weight}</div>
            <p className={styles.description}>{product.description}</p>
            
            <ul className={styles.features}>
              {product.features.map((feature, i) => (
                <li key={i}>{feature}</li>
              ))}
            </ul>

            <button className={styles.buyBtn}>Reserve Box</button>
          </div>
        ))}
      </div>
      
      <div className={styles.philosophy}>
        <h3>Our Promise</h3>
        <p>
          We don't measure our success by the mangoes we sell. We measure it by the memories that return every season. 
          Every box contains the story of a season, from flower to family.
        </p>
      </div>
    </div>
  );
}
