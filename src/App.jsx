import { BrowserRouter, Routes, Route } from "react-router-dom";
import ModernFooter from "./pages/modernfooter-D14";

function App() {
  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<ModernFooter />} />
        </Routes>
      </BrowserRouter>
    </>
  );
}

export default App;
