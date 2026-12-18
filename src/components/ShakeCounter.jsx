//child
//shakeCounter updates after each "click", + 1
//returns total number of shakes plus count
//export default so that it is accessible in app.jsx
export default function ShakeCounter ({count}) { //make ShakeCounter display count prop
    return <p>Shakes: {count}</p>; //ShakeCounter will return number of shakes 
}