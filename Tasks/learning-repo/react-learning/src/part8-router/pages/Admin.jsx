function Admin() {
  return (
    <div>
      <h1>🔐 Админка</h1>
      <p>Эту страницу видит только администратор (IS_ADMIN = true в ProtectedRoute.jsx).</p>
    </div>
  );
}
export default Admin;
