import { Route, Routes } from "react-router"
import { BrowserRouter } from "react-router"
import Login from "./components/Login"
import LandingPage from "./components/LandingPage"

function App() {

  return (
    <BrowserRouter basename="/">
      <Routes>
        <Route path = "/" element= {<LandingPage />} />
          <Route path = "/login" element= {<Login />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
