export const metadata = {
  title: 'About | Hi, how are you?',
  description: 'A simple about page',
};

export default function AboutPage() {
  return (
    <div style={{
      minHeight: '100vh',
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      flexDirection: 'column',
      fontFamily: 'Arial, sans-serif'
    }}>
      <h1 style={{ fontSize: '3rem', marginBottom: '1rem' }}>
        hi those who know
      </h1>
      <p style={{ fontSize: '1.2rem', color: '#666' }}>
        
      </p>
    </div>
  );
}