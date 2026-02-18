import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import History from './pages/History';
import CameraView from './components/CameraView';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/camera" element={<CameraView />} />
        <Route path="/history" element={<History />} />
      </Routes>
    </Router>
  );
}

export default App;
