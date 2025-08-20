
import { Routes,Route } from 'react-router-dom'
import { Home } from './components/Home/Home'
import { Cart } from './components/CART/Cart'
import { Navbarcom } from './components/Navbar/Navbar.jsx'
import { Provider } from 'react-redux'
import { Productdetails } from './components/Productdetails/Productdetails.jsx'
import { store } from './components/Redux data/store.js'
function App() {
 

  return (
    <>
    <Provider store={store}>
          <Navbarcom></Navbarcom>
    <Routes>
      <Route path='/' element={<Home></Home>}></Route>
      <Route path='/cart' element={<Cart></Cart>}></Route>
      <Route path="/product/:id" element={<Productdetails></Productdetails>}></Route>
    </Routes>
      
    </Provider>
    
    </>
  )
}

export default App
