import { useState, useEffect } from "react"
import Countdown from './Countdown.jsx'
function App() {
  const [hours, setHours] = useState(0);
  const [mins, setMins] = useState(0);
  const [seconds, setSecs] = useState(0);
  const [startTimer, setStartTimer] = useState(false);
  const [timerid, setTimerid] = useState(0);
  const [pause, setPause] = useState(false);
  const handleStart = ()=>{
    
    setStartTimer(true);
  }
  const handleReset = () =>{
    setStartTimer(false);
    setHours(0);
    setMins(0);
    setSecs(0);
  }
  const handleInput = (e) =>{
    const id = e.target.id;
    const value = parseInt(e.target.value);
    if(id == "hours"){
      if(value> 60){
        setHours(24);
      }
      else if(value <0){
        setHours(24);
      }
      else{
        setHours(value)
      }
      
    }
    else if(id == "min"){
      if(value> 60){
        setMins(59);
      }
      else if(value <0){
        setMins(0);
      }
      else{
        setMins(value)
      }
      
    }
    else if(id == "sec"){
      if(value> 60){
        setSecs(59);
      }
      else if(value <0){
        setSecs(0);
      }
      else{
        setSecs(value);
      }
      
    }
  }
  const handleTimer = (hours,mins,seconds) =>{
    if(seconds >0){
      setSecs((s)=>s-1);
    }
    else if(seconds === 0 && mins>0){
      console.log('Seconds is 0');
      setMins((m)=>m-1);
      setSecs(59);
    }
    else if(mins === 0 ){
      setHours((h)=>h-1);
      setMins(59);
      setSecs(59);

    }

    if(seconds ===0 && mins === 0 && hours === 0){
      setHours(0);
      setMins(0);
      setSecs(0);
    clearInterval(timerid);
      alert('Timer is finished');
    }
  }
  useEffect(()=>{
    let tid;
    if(startTimer){
      tid = setInterval(()=>{
      handleTimer(hours,mins,seconds)
    },1000);
    setTimerid(tid);
    }
    return ()=>{
      clearInterval(tid);
    } 
  },[startTimer,hours,seconds,mins]);
  return (
    <>
      <div className="container">
        <div className="main">
          <h1 className="heading">Countdown timer</h1>
          <div className="body">
           {
            !startTimer ? <>
              <input type="number" max={60} min={0} id="hours" onChange={(e)=>handleInput(e)} className="input" placeholder="HH"/>:&nbsp; &nbsp;  
              <input type="number" id="min" onChange={(e)=>handleInput(e)} className="input" placeholder="MM"/>:&nbsp; &nbsp; 
              <input type="number" id="sec" onChange={(e)=>handleInput(e)} className="input" placeholder="SS"/>
              <button disabled={hours} onClick={handleStart} className="start-btn">Start</button>
             </>
               : <>
                    <Countdown hours={hours} seconds={seconds} mins={mins}/>
                    {
                      !pause ? <button onClick={handleStart} className="start-btn">Pause</button>
                      :<button onClick={handleReset} className="start-btn">Reset</button>
                    }
                    
                    
                 </>
           } 

              
          </div>
          
        </div>
        

      </div>
    </>
  )
}

export default App
