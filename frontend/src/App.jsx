import Navbar from "./components/Navbar";
import HomePage from "./pages/HomePage";

function App() {
  return (
    <div className="app-shell">
      <Navbar />
      <main className="main-content">
        <HomePage />
      </main>
    </div>
  );
}

export default App;
