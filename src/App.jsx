import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import LandingPage from './pages/LandingPage';
import UrlAnalyzer from './pages/UrlAnalyzer';
import TextAnalyzer from './pages/TextAnalyzer';
import ImageUpload from './pages/ImageUpload';
import ResultPage from './pages/ResultPage';
import './App.css';

function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/analisar-url" element={<UrlAnalyzer />} />
        <Route path="/analisar-texto" element={<TextAnalyzer />} />
        <Route path="/upload" element={<ImageUpload />} />
        <Route path="/resultado" element={<ResultPage />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
