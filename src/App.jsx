import { BrowserRouter, Routes, Route } from "react-router-dom";
import Counter1 from "./pages/counter-useReducer";
import Counter from "./pages/counter-useState";
import Counter2 from "./pages/counter-rtk";
import Menu from "./components/menu";
import "./index.css";
function App() {
  return (
    <BrowserRouter>
      <Menu />
      <Routes>
        <Route path="/" element={<Counter />} />
        <Route path="/use_state" element={<Counter />} />
        <Route path="/use_reducer" element={<Counter1 />} />
        <Route path="/rtk" element={<Counter2 />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
