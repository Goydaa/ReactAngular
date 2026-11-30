// Задание 1: футер с копирайтом.
function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer
      style={{
        marginTop: 40,
        paddingTop: 16,
        borderTop: '1px solid #e2e8f0',
        textAlign: 'center',
        color: '#94a3b8',
        fontSize: 13,
      }}
    >
      © {year} Каталог студентов. Учебный проект по React.
    </footer>
  );
}

export default Footer;
