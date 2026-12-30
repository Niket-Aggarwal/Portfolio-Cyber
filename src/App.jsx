import { Routes, Route } from 'react-router-dom';
import Background from './components/Background.jsx';
import MobileNotice from './components/MobileNotice.jsx';
import Navbar from './components/Main/Navbar.jsx';
import Home from './components/Main/Home.jsx';
import Tools from './components/Main/Tools.jsx';
import Projects from './components/Main/Projects.jsx';
import Achievements from './components/Main/Achievements.jsx';
import ExperienceStatus from './components/Main/ExperienceStatus.jsx';
import Contact from './components/Main/Contact.jsx';
import TerminalPage from './components/Terminal/TerminalPage.jsx';

function PortfolioPage() {
  return (
    <>
      <Navbar />
      <main className="mx-auto w-full max-w-6xl px-5 pt-16 sm:px-8">
        <Home />
        <Tools />
        <Projects />
        <Achievements />
        <ExperienceStatus />
        <Contact />
      </main>
    </>
  );
}

function App() {
  return (
    <Background>
      <MobileNotice />
      <Routes>
        <Route path="/" element={<PortfolioPage />} />
        <Route path="/terminal" element={<TerminalPage />} />
      </Routes>
    </Background>
  );
}

export default App;