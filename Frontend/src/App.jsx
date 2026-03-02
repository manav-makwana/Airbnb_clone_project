import {Header} from "./components/index";
import {Footer} from "./components/index";
import { Outlet } from "react-router-dom";
import "./App.css";

function App() {
  return(
    <>
      <Header/>
        <div className="main">
          <Outlet/>
        </div>
      <Footer/>
    </>
  );
  
}

export default App;
