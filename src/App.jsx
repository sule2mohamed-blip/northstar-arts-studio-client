import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Explore from './pages/Explore';
import About from './pages/About';
import Login from './pages/Login';
import Register from './pages/Register';
import SubmitArtwork from './pages/SubmitArtwork';
import ArtistProfile from './pages/ArtistProfile';
import ArtworkDetails from './pages/ArtworkDetails';

function App() {
  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/explore" element={<Explore />} />
        <Route path="/about" element={<About />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/submit" element={<SubmitArtwork />} />
        <Route path="/artist/:username" element={<ArtistProfile />} />
        <Route path="/artwork/:id" element={<ArtworkDetails />} />
      </Routes>
    </>
  );
}

export default App;