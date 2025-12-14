import { useState } from 'react';
import { Header } from './components/Header';
import { WelcomeScreen } from './components/WelcomeScreen';
import { CardManager } from './components/CardManager';

function App() {

  const [hasStarted, setHasStarted] = useState(false);

  const handleStart = () => {
    setHasStarted(true);
  };

  // if (!hasStarted) {
  //   return <WelcomeScreen onStart={handleStart} />;
  // }

  return (
    <div>
      {/* El Header siempre se ve */}
      <Header />

      <main style={{ padding: '20px' }}>
        {!hasStarted ? (
          <WelcomeScreen onStart={handleStart} />
        ) : (
          <div>
            <button
              onClick={() => setHasStarted(false)}
              style={{ marginBottom: '20px', background: 'transparent', border: 'none', textDecoration: 'underline', cursor: 'pointer' }}
            >
              ← Volver al inicio
            </button>

            {/* AQUÍ ESTÁ EL COMPONENTE PRINCIPAL */}
            <CardManager />
          </div>
        )}
      </main>

      {/* Footer estático */}
      <footer style={{ textAlign: 'center', padding: '20px', fontSize: '0.8rem', color: '#666' }}>
        © {new Date().getFullYear()} TCGDex App
      </footer>
    </div>
  )
}

export default App
