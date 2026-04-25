
import { useState } from "react"
import Snowfall from "react-snowfall"

interface Question {
  question: string
  correct_answer: string
  incorrect_answers: string[]
}

function Quiz() {
  const [questions, setQuestions] = useState<Question[]>([])
  const [loading, setLoading] = useState(false)
  const [currentQ, setCurrentQ] = useState(0)
  const [score, setScore] = useState(0)
  const [selected, setSelected] = useState<string | null>(null)
  const [showResult, setShowResult] = useState(false)


  const [category, setCategory] = useState<string>("")
  const [started, setStarted] = useState(false)

  
  const decodeHTML = (html: string): string => {
    const txt = document.createElement("textarea")
    txt.innerHTML = html
    return txt.value
  }

  
  const fetchQuiz = async () => {
    let url = "https://opentdb.com/api.php?amount=5&type=multiple"

    if (category) {
      url += `&category=${category}`
    }

    const res = await fetch(url)
    const data = await res.json()
    setQuestions(data.results)
    setLoading(false)
  }

  // Handle option click
  const handleOptionClick = (option: string) => {
    setSelected(option)

    if (option === questions[currentQ].correct_answer) {
      setScore((prev) => prev + 1)
    }
  }

  // Next question
  const nextQuestion = () => {
    setSelected(null)

    if (currentQ + 1 < questions.length) {
      setCurrentQ(currentQ + 1)
    } else {
      setShowResult(true)
    }
  }

  
  if (!started) {
    return (
      <div className="p-8 text-center">
        <button onClick={() => window.location.href = "/"} className="bg-gray-300 hover:bg-gray-400 text-gray-800 font-bold py-2 px-4 rounded cursor-pointer">
          Back
        </button>
        <h1 className="text-3xl font-bold mb-4">
          Select Quiz Category 🎯
        </h1>

        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          className="p-2 border rounded mb-4"
        >
          <option value="">Any Category</option>
          <option value="9">General Knowledge</option>
          <option value="18">Computer Science</option>
          <option value="21">Sports</option>
          <option value="23">History</option>
          <option value="17">Science & Nature</option>
        </select>

        <br />

        <button
          onClick={() => {
            setStarted(true)
            setLoading(true)
            fetchQuiz()
          }}
          className="bg-blue-500 text-white px-6 py-2 rounded cursor-pointer"
        >
          Start Quiz
        </button>
      </div>
    )
  }

 
  if (loading) {
    return <h1 className="text-center mt-10">Loading...</h1>
  }

 
  if (showResult) {
    return (
      <div className="p-8 text-center">
        <button onClick={() => window.location.href = "/"} className="bg-gray-300 hover:bg-gray-400 text-gray-800 font-bold py-2 px-4 rounded cursor-pointer">
          Back to Home
        </button>
        <h1 className="text-3xl font-bold mb-4">
          Quiz Completed 🎉
        </h1>

        <h2 className="text-xl">
          Your Score: {score} / {questions.length}
        </h2>

        <p className="text-lg">
          (You answered {score} out of {questions.length} correctly.)
        </p>

        {score >= 4 ? (
          <b className="text-green-500 text-lg mt-2 block">
            Excellent work!
          </b>
        ) : score >= 2 ? (
          <p className="text-yellow-500 text-lg mt-2">
            Good effort!
          </p>
        ) : (
          <p className="text-red-500 text-lg mt-2">
            Keep practicing!
          </p>
        )}

        
        {score >= 5 && (
          <>
          <h3 className="text-violet-600 text-3xl block">Congratulations ! <span className="text-red-400 text-2xl block">Quiz Master</span> 🏆</h3>
            <Snowfall color="red" snowflakeCount={100} />
            <Snowfall color="yellow" snowflakeCount={110} />
            <Snowfall color="white" snowflakeCount={105} />
            <Snowfall color="blue" snowflakeCount={120} />
          </>
        )}

        <button
          onClick={() => window.location.reload()}
          className="mt-6 bg-yellow-400 px-6 py-2 rounded cursor-pointer"
        >
          Play Again
        </button>
      </div>
    )
  }

 
  const q = questions[currentQ]

  const options = [...q.incorrect_answers, q.correct_answer]
  options.sort(() => Math.random() - 0.5)

  return (
    <div className="p-8">
      <button
        onClick={() => window.location.href = "/"}
        className="bg-gray-300 hover:bg-gray-400 text-gray-800 font-bold py-2 px-4 rounded cursor-pointer"
      >
        Back to Home
      </button>

      <br /><br />

      <h1 className="text-2xl font-bold mb-4">
        Question {currentQ + 1} / {questions.length}
      </h1>

      <h2 className="mb-6 text-lg font-semibold">
        {decodeHTML(q.question)}
      </h2>

      <div className="flex flex-col gap-3">
        {options.map((opt, i) => {
          let bg = "bg-gray-200"

          if (selected) {
            if (opt === q.correct_answer) bg = "bg-green-400"
            else if (opt === selected) bg = "bg-red-400"
          }

          return (
            <button
              key={i}
              onClick={() => handleOptionClick(opt)}
              disabled={selected !== null}
              className={`${bg} p-3 rounded cursor-pointer`}
            >
              {decodeHTML(opt)}{" "}
              {opt === q.correct_answer && "✓"}{" "}
              {opt === selected && opt !== q.correct_answer && "✗"}
            </button>
          )
        })}
      </div>

      {selected && (
        <button
          onClick={nextQuestion}
          className="mt-6 bg-blue-500 text-white px-6 py-2 rounded cursor-pointer"
        >
          Next
        </button>
      )}
    </div>
  )
}

export default Quiz