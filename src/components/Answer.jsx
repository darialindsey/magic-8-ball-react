//child
//child shows Answer text
//answers = a list of possible answer strings
//function getRandomAnswer
//the function picks a random index from zero to (multipled to get full string/array length)
//return the answer at selected index 
//return answer inside of magic 8-ball?
//export to App 
const answers = [
//answers object containing random answers to iterate through
    "Without a doubt.", 
    "All the signs point to yes.", 
    "Indubitably.",
    "It is written in the stars, therefore it is certain.",
    "Not quite yet, try again.",
    "I'd say most likely.",
    "Yes.",
    "No.",
    "Of course.",
    "I don't see why not :).",
    "Hazy, try again.",
    "Don't count on it.",
    "My sources say no.",
    "My sources say yes, actually.",
    "Ask again later.",
    "Maybe.",
    "Yes, if you like pina coladas.",
    "Abso-special-lutely!"
]
export default function getRandomAnswer({answer}) {
    //function to get random answer from answers array
    //catch if question was input or "asked"
    const randomIndex = Math.floor(Math.random() * answers.length);
    return answers[randomIndex]; //randomIndex from answers array
}