interface WelcomeScreenProps {
    onStart: () => void;
}


export const WelcomeScreen = ({ onStart }: WelcomeScreenProps) => {
    return (
        <div style={styles.container}>
            <h2>¡Bienvenido Maestro Pokémon!</h2>
            <p>Empieza a buscar cartas y encuentra todas tus favoritas</p>

            {/* Imagen estática */}
            <img
                src="https://decartascoleccionables.com/wp-content/uploads/2021/01/dorso-carta-pokemon-725x1024.jpg"
                alt="Dorso carta Pokemon"
                style={styles.image}
            />
            {/* Botón que ejecuta la función recibida (Requisito cumplido) */}
            <button onClick={onStart} style={styles.button}>
                Comenzar Aventura
            </button>
        </div>
    );

};

// Estilos
const styles = {
  container: {
    display: 'flex',
    flexDirection: 'column' as const,
    alignItems: 'center',
    justifyContent: 'center',
    height: '70vh',
    textAlign: 'center' as const,
    gap: '20px'
  },
  image: {
    width: '150px',
    borderRadius: '10px',
    boxShadow: '0 4px 8px rgba(0,0,0,0.2)'
  },
  button: {
    padding: '10px 20px',
    fontSize: '1.2rem',
    backgroundColor: '#ff5050', // Rojo
    color: 'white',
    border: 'none',
    borderRadius: '50px',
    cursor: 'pointer',
    marginTop: '20px'
  }
};
