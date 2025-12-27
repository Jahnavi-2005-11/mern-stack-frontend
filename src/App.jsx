import { BrowserRouter, Route, Routes } from "react-router-dom";
import User from "./component/user";
import Home from "./component/Home";

function App(){
  return(
    <BrowserRouter>
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/user" element={<User />} />
    </Routes>
    </BrowserRouter>
  )
}
export default App