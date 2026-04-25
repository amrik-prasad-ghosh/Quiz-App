
import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'

function Login() {
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const navigate = useNavigate()

  useEffect(() => {
    if (localStorage.getItem("user") === "true") {
      navigate("/quiz")
    }
  }, [])

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault()

    const storedUser = localStorage.getItem("quizUser")

    if (!storedUser) {
      alert("Please signup first")
      return
    }

    const user = JSON.parse(storedUser)

    if (email === user.email && password === user.password) {
      localStorage.setItem("user", "true")
      navigate("/")
    } else {
      alert("Invalid credentials")
    }
  }

  return (
    
    <div className='flex justify-center items-center h-screen bg-gray-100'>
        <h1></h1>
      <form onSubmit={handleLogin} className='bg-white p-8 rounded shadow w-80'>

        <h2 className='text-xl font-bold mb-4 text-center'>Login</h2>

        <input type="email" placeholder="Email"
          onChange={(e) => setEmail(e.target.value)}
          className='w-full mb-3 p-2 border rounded' required />

        <input type="password" placeholder="Password"
          onChange={(e) => setPassword(e.target.value)}
          className='w-full mb-3 p-2 border rounded' required />

        <button className='w-full bg-blue-500 text-white p-2 rounded'>
          Login
        </button>

      </form>
    </div>
  )
}

export default Login