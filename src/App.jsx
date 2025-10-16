import './App.css'
import { BrowserRouter, Routes, Route, Link } from "react-router-dom"
import SignIn from './pages/SignIn'
import Dashboard from './pages/Dashboard'

function App() {

  return (
    <div>
      <BrowserRouter>
        <Routes>
          <Route path='/' element={<SignIn />} />
          <Route path='/dashboard' element={<Dashboard />} />
        </Routes>
      </BrowserRouter>

    </div>
  )
}

export default App
