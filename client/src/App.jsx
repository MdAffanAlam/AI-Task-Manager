import { BrowserRouter, Route, Routes } from "react-router-dom"
import NavBar from "./component/NavBar"
import Footer from "./component/Footer"
import ChatArea from "./component/ChatArea"
import About from "./component/About"



function App() {

  return (

      <BrowserRouter>
        <NavBar/>
        <Routes>
        <Route path="/" element={<ChatArea />} />
        <Route path="/about" element={<About/>}/>
      </Routes>
        <Footer/>
      </BrowserRouter>
    
  )
}

export default App
