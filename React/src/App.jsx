import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import HomePage from './pages/HomePage';
import EditExercisePage from './pages/EditExercisePage';
import AddExercisePage from './pages/AddExercisePage';

function App() {
  return (
    <Router>
      <header>
        <h1>Exercise Tracker</h1>
        <p>Log your sets and keep them in one place.</p>
      </header>
      <main>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/add-exercise" element={<AddExercisePage />} />
          <Route path="/edit-exercise/:id" element={<EditExercisePage />} />
        </Routes>
      </main>
      <footer>© 2025 Ahmed Thalij</footer>
    </Router>
  );
}

export default App;
