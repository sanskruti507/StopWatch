import { useState,useEffect,useRef } from 'react'
import './App.css'

function App() {
  

  const[time,setTime]=useState(0);

  let timerRef=useRef(null);

  function StartTimer(){
    timerRef.current=setInterval(()=>{
      setTime(time=>time+1)
    },1000
    );

  }
  function StopTimer(){
    clearInterval(timerRef.current);
    timerRef.current=null;

  }
  function ResetTimer(){
    StopTimer();
    setTime(0);

  }

  // const [count, setCount] = useState(0)
  // let val=useRef(0);

  // let btnRef=useRef();

  // const handleClick = () => {
  //   setCount(count + 1)
  //   val.current=val.current+1
  //   console.log("val",val.current)
  // }

  //  const handleColor = () => {
  //   btnRef.current.style.backgroundColor="red";
  //  }


// useEffect(() => {
//     console.log("render hua")
//   })
  
  
  //   <>
  //  {/* <button
  //  ref={btnRef} onClick={handleClick}
  //  >
  //   increment
  //  </button>

  //   <button onClick={handleColor}>
  //   Change Color
  //   </button>
  //   </> */
  return(
    <div>
      <h1>StopWatch: {time} seconds</h1>
      <div className='container'>
  <button onClick={StartTimer}>
    Start
  </button>
  <br/>
  <button onClick={StopTimer}>
    Stop
  </button>
  <br/>
  <button onClick={ResetTimer}>
    Reset
  </button>
</div></div>
  )}
  
  


export default App
