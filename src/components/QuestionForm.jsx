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

export default function QuestionForm() {
    const [] = useState();
    function handleClick() {
    //nested handleClick function inside of QuestionForm
    }
    return (
        <div>
            <p>Ask a yes or no question:</p> //may need question form instead 
            <button></button> //button should be on QuestionForm
            <p>{answer}</p> //should display 8-ball answer 
        </div>
    )
}