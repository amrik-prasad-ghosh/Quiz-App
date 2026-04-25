
import React from 'react'
import { Navigate, useNavigate } from 'react-router-dom';

function Home() {
  const navigate = useNavigate();

  const logout = () => {
    localStorage.removeItem("user")
    navigate("/")
  }

  const FirstBtn = () => {
    navigate("/quiz")
  }

  return (
    <div className='p-8 min-h-screen w-screen bg-gray-500'>
      <div className='bg-gray-500 flex'>

        <div className=''>
          <h1 className='text-white text-4xl font-bold mb-4'>
            Make Learning Fun with <span className='text-yellow-400'>QUIZZES</span>
          </h1>

          <h3 className='text-white text-lg mb-6'>
            Turn your sessions into interactive competitions. Quizzes make every session memorable by adding energy, boosting participation, and making learning stick. Create your first quiz and watch the fun unfold!
          </h3>
        </div>

      </div>

      <div className='flex gap-6 flex-wrap'>
        <img className='w-64 h-64 object-cover rounded-lg' src="https://apptraitsolutions.com/wp-content/uploads/2021/01/C88IZyEo7g-1-768x768.jpg" alt="quiz" />

        <img className='w-64 h-64 object-cover rounded-lg' src="https://repository-images.githubusercontent.com/182525249/aadd7a80-54fe-11eb-9872-ccd06b8789b6" alt="quiz app" />

        <img className='w-64 h-64 object-cover rounded-lg' src="https://media3.giphy.com/media/v1.Y2lkPTZjMDliOTUyeDl2eGp3dnZiNWlheWVydngzbGM2bXhlYzJ2N2g3bzk3Y2t0Y3BheSZlcD12MV9zdGlja2Vyc19zZWFyY2gmY3Q9cw/AUZJqAkJUS51eWxKIi/giphy.gif" alt="fun gif" />

        <img className='w-64 h-64 object-cover rounded-lg' src="https://static.vecteezy.com/system/resources/thumbnails/029/923/167/small/megaphone-banner-quiz-label-stock-illustration-vector.jpg" alt="quiz gif" />
      </div>

      <div className='mt-8'>
        <button
          onClick={FirstBtn}
          className='bg-yellow-400 text-gray-800 font-bold py-2 px-6 rounded-full cursor-pointer hover:bg-yellow-500 transition'
        >
          Create your first quiz
        </button>
      </div>
    </div>
  )
}

export default Home
