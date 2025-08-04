import Header from "./components/Header/Header.jsx";
import CoreConceptsArea from "./components/Layout/CoreConceptsArea/CoreConceptsArea.jsx";
import ExamplesArea from "./components/Layout/ExamplesArea/ExamplesArea.jsx";

function App() {

  return (
    <>
      <Header />
      <main>
        <CoreConceptsArea />
        <ExamplesArea />
      </main>
    </>
  );
}

export default App;
