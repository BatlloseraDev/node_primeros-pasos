export const Header = () => {
    return (
        <header style={styles.header}>
            <h1 style={styles.title}>🃏 TCGDex Finder</h1>
        </header>
    );
};

const styles = {
    header: {
        backgroundColor: '#ffcb05', 
        padding: '1rem',
        textAlign: 'center' as const,
        borderBottom: '4px solid #3b4cca', 
        boxShadow: '0 2px 5px rgba(0,0,0,0.1)'
    },
    title: {
        margin: 0,
        color: '#3b4cca',
        fontSize: '1.5rem',
        fontFamily: 'Arial, sans-serif'
    }
}