import "./App.css";
import { BrowserRouter as Router, Route,Routes } from "react-router-dom";

import Home from './pages/Home';
import ProductDetails from "./pages/ProductDetails";

// import components 

import SideBar from './components/SideBar';
import Footer from './components/Footer';
import Header from './components/Header';
function App() {
  return (
   <div className="overflow-hidden">
      <Router>
        <Header/>
        <Routes>
          <Route path="/" element={<Home/>}/>
          <Route path="/product/:id" element={<ProductDetails/>}/>
        </Routes>
        <SideBar/>
        <Footer/>
      </Router>
   </div>
  );
}

export default App;
