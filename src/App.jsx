import React from 'react'
import Nav from './Nav'
import Home from './Home'
import About from './About'
import {BrowserRouter,Route, Routes} from 'react-router-dom' 
import Style from './Style'

const App = () => {
  return (
    <div>

    <BrowserRouter>
    <Nav/>
    <Routes>
        <Route path='/' element={<Home/>}/>
      <Route path='/about' element={<About/>}/>
      <Route path='/style' element={<Style/>}/>
  </Routes>
     </BrowserRouter>



    </div>
  )
}

export default App