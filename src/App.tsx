import { BrowserRouter, Route, Routes } from "react-router";
import Home from "./page/Home";
import Results from "./page/Results";

const App = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/results" element={<Results />} />
      </Routes>
    </BrowserRouter>
  );
};

export default App;
