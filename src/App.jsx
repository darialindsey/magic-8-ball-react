import { useState } from 'react';
import ShakeCounter from './components/ShakeCounter.jsx';
import Answer from './components/Answer.jsx';
import QuestionForm from './components/QuestionForm.jsx';
import { getRandomAnswer } from './components/Answer.jsx./answers';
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
//render counter, pass prop inside returned div
//shakeCount should increase with each click, shakeCount + 1 or shakeCount++
//history return should consist of joining question + answer and adding them to history list, keeping 5 most recent Q/A's
//message return: does message change after click?
//current answer return: connect to answers array

export default function App() {
  const [count, setCount] = useState(0); //ShakeCount starts at zero, updates on click
  const [currentAnswer, setCurrentAnswer] = useState("8"); //initial value 8, allows 8-ball answer to update, check if Answer is a reserved term
  const [message, setMessage] = useState("Ask a question to begin.");
//handleClick function needed here?
  function handleShake(questionAsked) {
    //if length of input === 0
    //set a message("Please ask a question first.");
    //return;
    //OR if input does not end with "?"
    //set the message ("End your question with a question mark")
    const trimmed = questionAsked.trim();

    if (trimmed.length === 0) {
      setMessage("Please ask a question first.");
      return;
    }
    if (!trimmed.endsWith("?")) {
      setMessage("End your question with a question mark.");
      return;
    }

    setCurrentAnswer(getRandomAnswer());
    setShakeCount(shakeCount + 1);
    setMessage("The ball has spoken.");
  }


  return (
    //return H1, ShakeCounter, Answer
    
    <main>
    <h1>Magic 8-Ball</h1>
    <h2>React Game</h2>
    <Answer answer={currentAnswer} /> //render Answer, pass prop
    <QuestionForm onShake={handleShake} message={message} /> //render QuestionForm, onClick, message
    <ShakeCounter count={shakeCount} /> //render ShakeCounter, pass prop
    
    </main>
    
  );
}
