import BootIntro from './components/ui/BootIntro.jsx';
import TerminalBackground from './components/ui/TerminalBackground.jsx';
// import { Routes, Route } from "react-router-dom";

function App() {
  return (
    <TerminalBackground>
      <BootIntro />
      {/* <Routes>
        <Route path="/" element={<Home />} />
      </Routes> */}
    </TerminalBackground>
  );
}

export default App;