import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

//Components
import Navbar from './components/ui/Navbar';
import Footer from './components/ui/Footer';

// Pages
import CombatTracker from './pages/CombatTracker';

// Components for combat tracker page
import PlayerCard from './components/PlayerCard';
import PlayerInfo from './components/PlayerInfo';
import PlayerEditor from './components/PlayerEditor';

const App = () => {
  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/" element={<CombatTracker />} />
        <Route path="/player/card" element={<PlayerCard />} />
        <Route path="/player/:playerName" element={<PlayerInfo />} />
        <Route path="/player/:playerName/edit" element={<PlayerEditor />} />
      </Routes>
      <Footer />
    </Router>
  );
};

export default App;
