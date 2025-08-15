import { useState } from 'react'
import './App.css'

function App() {
  const[weight,setWeight] =useState(0);
  const[height,setHeight] =useState(0);
  const[message,setMessage] = useState('');
  const[bmi,setBmi] = useState('');

  //logic
  let calcBmi = (e)=> {
    e.preventDefault();
  
    if(weight == 0 || height == 0)
    {
        alert("Please enter a valid weight and height");
    }
    else{
     
      let bmi = ((weight)/(height * height * 0.092899))
      setBmi(bmi.toFixed(1))
  
      if(bmi <25){
        setMessage("You are underweight")
      }
      else if(bmi >= 25 && bmi <30){
        setMessage("You are healthy weight")
      }else{
        setMessage("You are overweight")
      }
    }
  }
  //reload
  let reload = () =>{
    window.location.reload()
  }
  return (
   <div className='app'>
   <div className='container'>
      <h1 > BMI CALCULATOR</h1>
      <form onSubmit={calcBmi}>
        <div>
          <label>weight (kg)</label>
          <input 
            type="text"
            placeholder="Enter weight" 
            value={weight}
            onChange={(e) => setWeight(e.target.value)} 
           ></input>
          <label> Height (feet)</label>
          <input 
            type="text" 
            placeholder="enter height"
            value={height}
           onChange={(e) => setHeight(e.target.value)} 
          ></input>
          <button type="submit">Submit</button>
          <button type="submit" onClick={reload}>Reload</button>
          <p>Your BMI is : {bmi}</p>
          <p>{message}</p>
        </div>
      </form>
   </div>
   </div>
  )
}

export default App
