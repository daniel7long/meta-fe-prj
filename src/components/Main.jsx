import { Routes, Route } from 'react-router-dom';
import HomePage from '../pages/HomePage.jsx';
import PlaceholderPage from '../pages/PlaceholderPage.jsx';

// <main> landmark holding the route table.
function Main() {
  return (
    <main id="main-content" tabIndex={-1}>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/menu" element={<PlaceholderPage title="Menu" />} />
        <Route path="/order-online" element={<PlaceholderPage title="Order Online" />} />
        <Route path="/login" element={<PlaceholderPage title="Login" />} />
        <Route
          path="*"
          element={<PlaceholderPage title="Page not found" message="Sorry, we couldn't find that page." />}
        />
      </Routes>
    </main>
  );
}

export default Main;
