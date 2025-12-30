import "./App.css";
import Login from "./Login";
import Footer from "./footer";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import SignUp from "./SignUp";
function App() {
  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<SignUp />} />
        </Routes>
        {/* <Footer /> */}
      </BrowserRouter>
    </>
  );
}

export default App;
