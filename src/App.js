import { useEffect, useState } from 'react';
import { onAuthStateChanged, signOut } from 'firebase/auth';
import './App.css';
import { auth } from './Firebase/firebase';
import Navbar from './Components/Navbar.jsx';
import Footer from './Components/Footer.jsx';
import Home from './Pages/Home.jsx';
import Login from './Pages/Login.jsx';

function App() {
  const [currentPage, setCurrentPage] = useState('home');
  const [user, setUser] = useState(null);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (firebaseUser) => {
      if (firebaseUser) {
        setUser({
          name: firebaseUser.displayName,
          email: firebaseUser.email,
          photoURL: firebaseUser.photoURL,
        });
        setCurrentPage('home');
      } else {
        setUser(null);
      }
    });

    return () => unsubscribe();
  }, []);

  const handleNavigate = (page, sectionId) => {
    setCurrentPage(page);

    if (page === 'home') {
      setTimeout(() => {
        if (sectionId && sectionId !== 'home') {
          const el = document.getElementById(sectionId);
          if (el) {
            el.scrollIntoView({ behavior: 'smooth' });
            return;
          }
        }
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }, 0);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleLoginSuccess = (loggedInUser) => {
    setUser(loggedInUser);
    setCurrentPage('home');
  };

  const handleLogout = async () => {
    try {
      await signOut(auth);
    } finally {
      setUser(null);
      setCurrentPage('home');
    }
  };

  return (
    <div className="app-layout">
      <Navbar
        currentPage={currentPage}
        onNavigate={handleNavigate}
        user={user}
        onLogout={handleLogout}
      />

      <main className="main-content">
        {currentPage === 'login' ? (
          <Login onLoginSuccess={handleLoginSuccess} />
        ) : (
          <Home />
        )}
      </main>

      <Footer />
    </div>
  );
}

export default App;
