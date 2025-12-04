import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import FlexBoxFroggy from "./pages/FlexBoxFroggy";
import Header from "./layout/Header";


function App() {
  return (
    <>
        <BrowserRouter>
          <Header/>
          <Routes>
            <Route path="/" element={<Home/>}/>
            <Route path="/game" element={<FlexBoxFroggy/>}/>
          </Routes>
        </BrowserRouter>
    </>
  );
}

export default App;
