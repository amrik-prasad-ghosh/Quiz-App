
import { Link, useNavigate } from 'react-router-dom'

function Navbar() {
  const navigate = useNavigate()
  const isLoggedIn = localStorage.getItem("user") === "true"

  const logout = () => {
    localStorage.removeItem("user")
    navigate("/login")
  }

  return (
    <div className='p-5 bg-gray-700 flex justify-between'>
      <Link to="/" className='text-white text-xl font-bold'>
        Quiz App
      </Link>

      <div className='text-white flex gap-4'>
        {!isLoggedIn ? (
          <>
            <Link to="/login">Login</Link>
            <Link to="/signup">Signup</Link>
          </>
        ) : (
          <button className='bg-gray-650 rounded-full cursor-pointer' onClick={logout}>Logout</button>
        )}
      </div>
    </div>
  )
}

export default Navbar



