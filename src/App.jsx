import "./App.css";
import { Route, BrowserRouter as Router, Routes } from "react-router-dom";
import About from "./pages/About";

const App = () => {
  return (
    <main className="bg-slate-300/20">
      <Router>
        {/* <Navbar /> */}
        <Routes>
          <Route path="/" element={<About />} />
        </Routes>
      </Router>
    </main>
  );
};

export default App;
