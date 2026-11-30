// Общая обёртка-карточка для упражнений (использует children).
function Section({ title, children }) {
  return (
    <section
      style={{
        background: 'white',
        border: '1px solid #e2e8f0',
        borderRadius: 12,
        padding: 20,
        marginBottom: 20,
        boxShadow: '0 2px 8px rgba(0,0,0,0.04)',
      }}
    >
      <h2 style={{ fontSize: 18, marginBottom: 14 }}>{title}</h2>
      {children}
    </section>
  );
}

export default Section;
