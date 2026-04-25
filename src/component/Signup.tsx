
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

function Signup() {
  const navigate = useNavigate()

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: ""
  })

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    localStorage.setItem("quizUser", JSON.stringify(formData))
    alert("Signup Successful!")

    navigate("/login")
  }

  return (
    <div className="flex justify-center items-center h-screen bg-gray-100">
      <form onSubmit={handleSubmit} className="bg-white p-8 rounded shadow w-80">

        <h2 className="text-xl font-bold mb-4 text-center">Signup</h2>

        <input name="name" placeholder="Name"
          value={formData.name} onChange={handleChange}
          className="w-full mb-3 p-2 border rounded" required />

        <input name="email" type="email" placeholder="Email"
          value={formData.email} onChange={handleChange}
          className="w-full mb-3 p-2 border rounded" required />

        <input name="password" type="password" placeholder="Password"
          value={formData.password} onChange={handleChange}
          className="w-full mb-3 p-2 border rounded" required />

        <button className="w-full bg-blue-500 text-white p-2 rounded">
          Signup
        </button>

      </form>
    </div>
  )
}

export default Signup