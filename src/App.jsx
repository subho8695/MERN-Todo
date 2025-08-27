import './App.css'
import Common from './Components/Common'
import { Routes,Route } from 'react-router-dom'
import All from './Pages/All'
import Active from './Pages/Active'
import Complete from './Pages/Complete'
function App() {

  return (
    <div className='flex items-center justify-center min-h-screen'>
      <Routes>
        <Route path='/' element = {<All/>}/>
        <Route path='/Active' element = {<Active/>}/>
        <Route path='/Complete' element = {<Complete/>}/>
      </Routes>
    </div>
  )
}

export default App
