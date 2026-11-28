import Header from './components/Header.jsx';
import Main from './components/Main.jsx';
import Footer from './components/Footer.jsx';

// Root layout using a fragment + semantic landmarks (header / main / footer).
function App() {
  return (
    <>
      <a href="#main-content" className="skip-link">Skip to main content</a>
      <Header />
      <Main />
      <Footer />
    </>
  );
}

export default App;
