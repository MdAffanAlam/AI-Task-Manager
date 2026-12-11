import { BrowserRouter, Route, Routes } from "react-router-dom"
import NavBar from "./component/NavBar"
import Footer from "./component/Footer"
import ChatArea from "./component/ChatArea"



function App() {

  return (

      <BrowserRouter>
        <NavBar/>
        <Routes>
        <Route path="/" element={<ChatArea />} />
      </Routes>
        <Footer/>
      </BrowserRouter>
    
  )
}

export default App
