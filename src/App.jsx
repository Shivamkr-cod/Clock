import Clkhead from "./component/clkheading"
import Clkmoto from "./component/clkmoto"
import Currenttime from "./component/currenttime"
import "./App.css"
function App() {
  return (
 <div className="body">
    <center className="main">
     <Clkhead></Clkhead>
      <Clkmoto></Clkmoto>
      <Currenttime></Currenttime>
   </center>
 </div>
  )
}
export default App
