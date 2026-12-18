import { useState } from 'react'
import './App.css'
import './ShakeCounter.jsx'
//App: the parent, holds all of game state
//imports: useState, four child components, function
//import ShakeCounter, Answer, History, QuestionForm
//components can be determined by deciphering which pieces have their own clear roles: App, Answer, QuestionForm, ShakeCounter, History
//states: 
// shakeCount starts at 0;
//history starts at 0 or none;
//message starting message "Ask a question to begin"
//current message or answer: check that it is least 8 characters long
//function handleShake recieves question from child, checks if question is empty, if so prompts user to ask a question
//draws Answer, QuestionForm, ShakeCounter
//shakeCount should increase with each click, shakeCount + 1 or shakeCount++
//history return should consist of joining question + answer and adding them to history list, keeping 5 most recent Q/A's
//message return: does message change after click?
//current answer return: connect to answers array

function App() {
  const [count, setCount] = useState(0);

  return (
    <>
    <h1>Magic 8-Ball React Game</h1>
    <button>
      type="button"
      // on click, set count + 1 
    </button>
    </>

export default App
