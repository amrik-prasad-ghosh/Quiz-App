import './App.css'
import Home from './component/Home'
import Navbar from './component/Navbar'
import Footer from './component/Footer'
import Quiz from './component/Quiz'
import { BrowserRouter,Routes,Route } from 'react-router-dom'
import Signup from './component/Signup'
import Login from './component/Login'

function App() {


  return (
    <>
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/quiz" element={<Quiz />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
      </Routes>
    </BrowserRouter>
    <Footer />
    </>
  )
}

export default App
