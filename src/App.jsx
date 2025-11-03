import { useState } from "react";
import StartPage from "./pages/StartPage";
import GamePage from "./pages/GamePage";
import ResultPage from "./pages/ResultPage";
import Header from "./components/Header";

function App() {
  const [page, setPage] = useState("start"); // start | game | result

  return (
    <div className="app-container">
      <Header />
      {page === "start" && <StartPage onStart={() => setPage("game")} />}
      {page === "game" && <GamePage onFinish={() => setPage("result")} />}
      {page === "result" && <ResultPage onRestart={() => setPage("start")} />}
    </div>
  );
}

export default App;
