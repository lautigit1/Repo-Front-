import React from 'react';

// ¡Magia! Importamos los componentes que acabamos de crear.
import Navbar from '../components/common/Navbar';
import Footer from '../components/common/Footer';
import Button from '../components/common/Button';

const HomePage = () => {
  return (
    <div>
      <Navbar />
      <main>
        <h2>Bienvenido a la Página de Inicio</h2>
        <p>Este es el futuro de la moda, papá.</p>
        <Button />
      </main>
      <Footer />
    </div>
  );
};

export default HomePage;