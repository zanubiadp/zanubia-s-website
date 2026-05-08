import './App.css';
import { HashRouter as Router, Routes, Route } from 'react-router-dom';
import NavBar from './Components/NavBar';
import { Home } from './Pages/Home';
import { Experience } from './Pages/Experience';
import { Projects } from './Pages/Projects';
import { BlogPost } from './Pages/BlogPost';

export default function App() {
  return (
    <Router>
      <NavBar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/experience" element={<Experience />} />
        <Route path="/projects" element={<Projects />} />
        <Route path="/blog/:slug" element={<BlogPost />} />
      </Routes>
    </Router>
  );
}
