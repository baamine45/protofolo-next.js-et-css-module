// ici on va afficher les tecnoligies utilisées dans notre portfolio, on utilise un composant Tag pour chaque technologie 
import styles from './Tag.module.css';

export default function Tag({ children }) {
    return (
        <span className={styles.tag}>
            {children}
        </span>
    );
}