import type { ErrorComponentProps } from '@tanstack/react-router';
import React from 'react';
import { ErrorComponent, Link, rootRouteId, useMatch, useRouter } from '@tanstack/react-router';
import s from './styles.module.css';

const DefaultCatchBoundary: React.FC<ErrorComponentProps> = ({ error }) => {
    const router = useRouter();
    const isRoot = useMatch({
        strict: false,
        select(state) {
            return state.id === rootRouteId;
        },
    });

    console.error(error);

    return (
        <section className={s.wrap}>
            <ErrorComponent error={error} />
            <footer className={s.footer}>
                <button
                    className={s.cta}
                    onClick={() => {
                        router.invalidate();
                    }}
                >
                    Try Again
                </button>
                {isRoot ? (
                    <Link className={s.cta} to="/">
                        Home
                    </Link>
                ) : (
                    <Link
                        className={s.cta}
                        to="/"
                        onClick={(event) => {
                            event.preventDefault();
                            window.history.back();
                        }}
                    >
                        Go Back
                    </Link>
                )}
            </footer>
        </section>
    );
};

export default DefaultCatchBoundary;
