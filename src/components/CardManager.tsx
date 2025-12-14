import { use, useState } from 'react';
import type { Card } from '../interfaces/card.interface';
import { getRandomCard } from '../api/tcg.api';

export const CardManager = () => {
    const [currentCard, setCurrentCard] = useState<Card | null>(null);

    const [favorites, setFavorites] = useState<Card[]>([]);

    const [loading, setLoading] = useState(false);

    const handleLoadCard = async () => {
        setLoading(true);
        const card = await getRandomCard();
        if (card) {
            setCurrentCard(card);
        }
        setLoading(false);
    };
    const handleDragStart = (e: React.DragEvent<HTMLDivElement>, card: Card) => {
        // Guardamos los datos de la carta en formato texto dentro del evento
        e.dataTransfer.setData('application/json', JSON.stringify(card));
        e.dataTransfer.effectAllowed = "move";
    };
    const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
        e.preventDefault();
    };

    const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
        e.preventDefault();

        const data = e.dataTransfer.getData('application/json');

        if (data) {
            const card: Card = JSON.parse(data);

            // Añado la carta a favoritos
            setFavorites((prevFavorites) => [...prevFavorites, card]);

            // Limpio la carta actual para simular que se "movió" de sitio
            setCurrentCard(null);
        }
    };
    return (
        <div style={styles.container}>

            {/* ZONA DE BÚSQUEDA */}
            <div style={styles.searchZone}>
                <h3>🔎 Buscador</h3>
                <button onClick={handleLoadCard} disabled={loading} style={styles.button}>
                    {loading ? 'Buscando...' : 'Cargar Carta Aleatoria'}
                </button>

                <div style={styles.cardContainer}>
                    {currentCard ? (
                        // ELEMENTO DRAGGABLE
                        <div
                            draggable={true} // Habilita el arrastre
                            onDragStart={(e) => handleDragStart(e, currentCard)}
                            style={styles.card}
                        >
                            <img src={currentCard.image} alt={currentCard.name} style={styles.cardImage} />
                            <p>{currentCard.name}</p>
                            <small>¡Arrástrame a favoritos!</small>
                        </div>
                    ) : (
                        <p style={{ marginTop: 20, color: '#888' }}>Dale al botón para encontrar cartas, puede tardar un poquito...</p>
                    )}
                </div>
            </div>

            {/* ZONA DE FAVORITOS (DROP AREA) */}
            <div
                style={styles.favoritesZone}
                onDragOver={handleDragOver} // Necesario para permitir el drop
                onDrop={handleDrop}         // Aquí ocurre la magia
            >
                <h3>❤️ Mazo Favorito ({favorites.length})</h3>

                {favorites.length === 0 && <p>Arrastra cartas aquí...</p>}

                <div style={styles.favoritesGrid}>
                    {favorites.map((fav, index) => (
                        <div key={`${fav.id}-${index}`} style={styles.miniCard}>
                            <img src={fav.image} alt={fav.name} style={{ width: '100%' }} />
                        </div>
                    ))}
                </div>
            </div>

        </div>
    );
}


const styles = {
  container: {
    display: 'flex',
    gap: '20px',
    maxWidth: '1000px',
    margin: '0 auto',
    height: '600px',
  },
  searchZone: {
    flex: 1,
    border: '2px dashed #ccc',
    borderRadius: '10px',
    padding: '20px',
    display: 'flex',
    flexDirection: 'column' as const,
    alignItems: 'center',
    backgroundColor: '#f9f9f9'
  },
  favoritesZone: {
    flex: 1,
    border: '2px solid #3b4cca',
    borderRadius: '10px',
    padding: '20px',
    backgroundColor: '#eef4ff',
    overflowY: 'auto' as const
  },
  button: {
    padding: '10px 20px',
    backgroundColor: '#3b4cca',
    color: 'white',
    border: 'none',
    borderRadius: '5px',
    cursor: 'pointer',
    fontSize: '1rem',
    marginBottom: '20px'
  },
  cardContainer: {
    minHeight: '300px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center'
  },
  card: {
    cursor: 'grab', 
    textAlign: 'center' as const,
    backgroundColor: 'white',
    padding: '10px',
    borderRadius: '8px',
    boxShadow: '0 4px 6px rgba(0,0,0,0.1)'
  },
  cardImage: {
    width: '200px',
    display: 'block',
    marginBottom: '10px'
  },
  favoritesGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(80px, 1fr))',
    gap: '10px',
    marginTop: '20px'
  },
  miniCard: {
    borderRadius: '4px',
    overflow: 'hidden',
    boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
  }
};