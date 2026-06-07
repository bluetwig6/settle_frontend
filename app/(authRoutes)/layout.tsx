import styles from './authRoutes.module.css'

export default function layout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
     <main className={styles.container}>
      {children}
    </main>
  );
}
