import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Dashboard from './components/Dashboard';
import './App.css';

function App() {
  return (
    <Router>
      <div className="App">
        <Header />
        <main className="main-content">
          <Routes>
            <Route path="/" element={
              <div className="home-page">
                <h1>Soo dhawoow E-Commerce</h1>
                <p>Raadi oo iibso products cusub</p>
              </div>
            } />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/products" element={<Dashboard />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;