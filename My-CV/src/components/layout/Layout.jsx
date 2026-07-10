// src/components/layout/Layout.jsx
import Header from '../Header/Header';
import Footer from '../Footer/Footer';

export default function Layout({ children }) {
  return (
    <>
      <Header />
      <main style={{ minHeight: '80vh', padding: '20px' }}>
        {children}
      </main>
      <Footer />
    </>
  );
}