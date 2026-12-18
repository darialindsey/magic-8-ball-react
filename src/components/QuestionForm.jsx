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
import useState from 'react';

export default function QuestionForm(onClick, message) {
    const [questionAsked, setQuestionAsked] = useState();
    function handleClick() {
    //nested handleClick function inside of QuestionForm sends question up, then clears box
        onClick(); //upon "shake" of magic 8-ball, use onShake instead?
        setQuestionAsked(""); //set question box back to ""
    }
    return (
        <div>
            <label for="question">Ask a yes or no question</label> //may need question form instead
            <input id="question" type="text" value="{question}"  />
            //event change
            <button></button> //button should be on QuestionForm
            <p>{message}</p> //should display 8-ball answer 
            
        </div>
    );
}