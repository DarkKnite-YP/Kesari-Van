import Link from 'next/link';
import styles from './Navigation.module.css';

export default function Navigation() {
  return (
    <nav className={styles.nav}>
      <div className={styles.brand}>
        <Link href="/">Kesari Van</Link>
      </div>
      <ul className={styles.links}>
        <li><Link href="/">The Living Orchard</Link></li>
        <li><Link href="/shop">Mango Shop</Link></li>
        <li><Link href="/adopt">Adopt a Tree</Link></li>
        <li><Link href="/farmer">Know the Farmer</Link></li>
        <li><Link href="/passport">Mango Passport</Link></li>
        <li><Link href="/diary">Orchard Diary</Link></li>
      </ul>
    </nav>
  );
}
