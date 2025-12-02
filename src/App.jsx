import { BrowserRouter, Route, Routes } from 'react-router-dom'
import './App.css'
import Navbar from './Components/Navbar'
import Home from './pages/Home'
import About from './pages/About'
import './Navbar.css'
import Footer from './Components/Footer'
import Contact from './pages/Contact'
import Login from './Components/Login'
import Register from './Components/Register'
import Recipes from './pages/Recipes'
import Create from './Components/Create'
import Search from './Components/Search'
import Admin from './Components/Admin'

function App() {
  return (
    <>
    <BrowserRouter>
      <Navbar/>
      <Routes>
        <Route path='/search' element={<Search/>}/>
        <Route path='/' element={<Home/>}/>
        <Route path='/about' element={<About/>} />
        <Route path="/contact" element={<Contact/>}/>
        <Route path='/login' element={<Login/>}/>
        <Route path='/register' element={<Register/>}/> 
        <Route path='/recipes' element={<Recipes/>}/> 
        <Route path='/breakfast' element={<Recipes category="breakfast"/>}/>
        <Route path='/lunch' element={<Recipes category="lunch"/>}/>
        <Route path='/snacks' element={<Recipes category="snacks"/>}/>
        <Route path='/desserts' element={<Recipes category="desserts"/>}/>
        {/* <Route path='/create' element={<Create/>}/> */}
        {/* <Route path='/admin' element={<Admin/>}/> */}
      </Routes>
      <Footer/>
    </BrowserRouter>
    </>
  )
}

export default App