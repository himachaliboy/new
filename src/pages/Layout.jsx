import { useEffect } from 'react'
import App from '../App'
import { BrowserRouter, Route, Routes } from 'react-router'
import { Header } from '../Component/Header'
import About from './About'
import Contact from './Contact'
import Blog from './Blog'
import { titles} from '../products/title'
import { Navigate } from 'react-router'
import Errorpage from './Errorpage'
import { useLocation } from 'react-router'
import Productdesc from '../products/Productdesc'
import Cart from './Cart'

const DynamicTitles=()=>{

const location=useLocation();
console.log(location.pathname)

useEffect(()=>{
  document.title=titles[location.pathname]
},[location.pathname])

return null


}


const Layout = () => {
  return (
    <>
    <BrowserRouter>
    <DynamicTitles/>
    <Header/>
    <Routes>
        <Route path="/" element={<App/>}></Route>
        <Route path="/about" element={<About/>} />
        <Route path="/contact" element={<Contact/>} />

         <Route path="/*" element={<Navigate to={"/"}/>} />
         <Route path='/products/:id/:title' element={<Productdesc/>}></Route>

         <Route path="/blog" element={<Blog/>}/>
         
         <Route path="booke_Flower" element={<h1>Flower Booke</h1>}/>
        <Route path="all_Decoration" element={<h1>All Types Of Flower Decoration</h1>}/>
        <Route path="flower_Pot" element={<h1>Flower Pot's </h1>}/>
        <Route path="/cart" element={<Cart/>}/>
    </Routes>
    </BrowserRouter>
      
    </>
  )
}

export default Layout
