import { useState } from "react";
import Navbar from "./Navbar";
import Home from "./Home";

function App() {
  const [selectedProgram, setSelectedProgram] = useState("");

  return (
    <>
      <Navbar />
      <Home
        selectedProgram={selectedProgram}
        onSelectProgram={setSelectedProgram}
      />
    </>
  );
}

export default App;
