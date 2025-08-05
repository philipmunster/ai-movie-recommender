import { useState, useRef, useEffect } from 'react'
import InputForm from './InputForm'
import Result from './Result'
import PopChoiceIcon from './assets/PopChoiceIcon.png'
import findMatch from './ai/findMatch'
import getMovie from './ai/getMovie'

findMatch("Movie about atoms")

function App() {
  const [userInput, setUserInput] = useState({})
  const [result, setResult] = useState({})
  const [loading, setLoading] = useState(false)

  function handleSubmit(formData) {
    const favorite = formData.get("favorite")
    const newOrClassic = formData.get("new-or-classic")
    const funOrSerious = formData.get("fun-or-serious")
    setUserInput({
      favorite,
      newOrClassic,
      funOrSerious
    })
  }

  useEffect(() => {
    if (Object.keys(userInput).length > 0) {
      async function displayResult() {
        setLoading(true)
        const inputStr = `
          Favorite movie? ${userInput.favorite} 
          New or classic movie? ${userInput.newOrClassic} 
          Fun or serioud movie? ${userInput.funOrSerious} 
        `
        const match = await findMatch(inputStr)
        const movieTitle = match?.title || "No movie found"
        const MovieYear = match?.releaseyear || "try again"
        const aiResponse = await getMovie(match, inputStr)
        setResult({
          movieTitle,
          MovieYear,
          aiResponse
        })
        setLoading(false)
      }
      displayResult()
    }
  }, [userInput])

  function handleRestart() {
    setUserInput([])
    setResult({})
  }

  return (
    <>
      <header>
        <img src={PopChoiceIcon} alt='PopChoice Logo'/>
        <h1>PopChoice</h1>
      </header>
      {Object.keys(result).length > 0 ? 
      <Result title={result.movieTitle} year={result.MovieYear} handleRestart={handleRestart}>
        {result.aiResponse}
      </Result> :
      loading ?
      <h1 className='loading'>Finding the perfect movie for you...</h1> :
      <InputForm handleSubmit={handleSubmit}/>}
    </>
  )
}

export default App
