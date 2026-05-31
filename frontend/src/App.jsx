import React, { useState } from "react";
import Calculator from "./components/Calculator/Calculator";
import Home from "./components/Home/Home";
import { ToastContainer } from "react-toastify";

const App = () => {
  const [homeTrue, setHomeTrue] = useState("true");

  return (
    <div>
      {homeTrue == "true" ? <Home setHomeTrue={setHomeTrue} /> : <Calculator />}
      <ToastContainer />
    </div>
  );
};

export default App;
