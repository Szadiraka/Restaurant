import "./App.css";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import HomePage from "./Pages/HomePage";
import CountriesPage from "./Pages/CountriesPage";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HomePage />}></Route>
        <Route path="/Countries" element={<CountriesPage />}></Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
