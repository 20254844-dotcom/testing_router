import { Route, Routes, HashRouter} from "react-router-dom"
import Navigation from "./components/Navigation"
import Home from "./pages/Home"
import About from "./pages/About"
import Contacts from "./pages/Contacts"
import User from "./pages/User"
import Uncontrolled from "./pages/Uncontrolled"
import './App.css'
import Controlled from "./pages/Controlled"


function App() {
  return (
    <>
    <HashRouter>
    <Navigation />

    <Routes>
      <Route path="/user/:id" element={<User />} />
      <Route path="/" element={<Home />} />
      <Route path="/contacts" element={<Contacts />} />
      <Route path="/About" element={<About />} />
      <Route path="/controlled" element={<Controlled />} />
      <Route path="/uncontrolled" element={<Uncontrolled />} />
    </Routes>
    </HashRouter>
    
     
    </>
  )
}

export default App
