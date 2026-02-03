export default function App(){
  const handlefun = (event)=>{
    alert("Thanks for clicking the button");
  }
    return(
    <>
    <h1>Event handling using the toggle message:</h1>
    <button onClick={handlefun}>Click me</button>
    </>
  )
}