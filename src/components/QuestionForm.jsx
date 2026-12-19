//child
//question text flows up to App via function
//answer and count flow down via props 
//user types a question into the box
//question is SET to question that was input
//user clicks "shake"
//QuestionForm "calls" onClick? with the current question
//props: onClick function, message
//Answer is displayed
//Question input doesn't stay in box, box is reset
//Input is joined with answer and added to history
import {useState} from 'react';

export default function QuestionForm({onShake, message}) { //change to onShake, destructured 
    const [questionAsked, setQuestionAsked] = useState(""); //initial value has no question
    function handleShake() { //changed to handleShake 
    //nested handleClick function inside of QuestionForm sends question up, then clears box
        onShake(questionAsked); //upon "shake" of magic 8-ball, sends question up to App, use onShake instead?
        setQuestionAsked(""); //set question box back to ""
    }
    //may need question form instead, added htmlFor, required in jsx
    //button should be on QuestionForm
    //should display 8-ball "message" Please ask a question first 
    //event change
    return (
        <div>
            <label htmlFor="questionAsked">Ask a yes or no question</label> 
            <input id="questionAsked" type="text" value={questionAsked} onChange={(event) => setQuestionAsked(event.target.value)}/>
            
            <button type="button" onClick={handleShake}>Shake</button> 
            <p>{message}</p> 
            
        </div>
    );
}