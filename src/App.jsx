import Accordion from "./components/Accordion.jsx";
import faqs from "./data/faqs.js";

function App() {
  return (
    <main className="page">
      <header className="page-header">
        <h1>Frequently asked questions</h1>
        <p>Select a question to read the answer. Only one stays open at a time.</p>
      </header>

      <Accordion items={faqs} />

      <footer className="page-footer">
        Sara Wadke &middot; Roll No. 41
      </footer>
    </main>
  );
}

export default App;
