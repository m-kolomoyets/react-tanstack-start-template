import { Link } from '@tanstack/react-router';
import s from './styles.module.css';

const NotFound: React.FC = () => {
    return (
        <section className={s.wrap}>
            <h1 className={s.title}>NotFound</h1>
            <footer className={s.footer}>
                <Link className={s.cta} to="/">
                    Home
                </Link>
            </footer>
        </section>
    );
};

export default NotFound;
