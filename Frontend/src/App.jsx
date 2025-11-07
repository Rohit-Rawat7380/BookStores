import Course from "./Components/Course.jsx"
import Home from "./Components/Home.jsx"
import Contact from "./Components/Contact.jsx"
import About from "./Components/About.jsx"
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import SignUp from "./Components/SignUp.jsx";
import Login from "./Components/Login.jsx";
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { useAuth } from "./Context/AuthProvider.jsx";

function App() {
   const [authUser,setAuthUser] = useAuth() ;
  return (
    <div className="overflow-x-hidden ">
     <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/course" element={authUser ? <Course /> : <Navigate to="/signup" />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/about" element={<About />} />
        <Route path="/signup" element={<SignUp />} />
        <Route path="/login" element={<Login />} />
      </Routes>
     </Router>
    <ToastContainer />
     </div>
  )
}

export default App
