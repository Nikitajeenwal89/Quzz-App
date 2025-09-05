 import React, { useState } from "react";
 import "./question.css";

 import {quz} from "./quz";

 const Quiz=()=>{
    const[data,setData]=useState(quz)
    const[index,setIndex]=useState(0)
    const[score,setScore]=useState(0)
    console.log(quz);
    const next =()=>{
        if(index < quz.length-1){
            setIndex(index+1) 
        } 
        else{
            document.querySelector(".score").innerHTML=`<p>your score: ${score}/5 </p>`
            document.querySelector(".quiz").innerHTML=""

            let nextBtn =document.querySelector("#next")
            nextBtn.innerHTML="play Again"
            nextBtn.classList.add("reset")
            const reset= document.querySelector(".reset");
            reset.addEventListener("click",()=>{
                window.location.reload()
            })
        }

const checked=document.querySelectorAll('.checkedValue')

checked.forEach((curVal)=>{
    curVal.checked=false

})



}


 const handleInput =(event)=>{
     let chooseVal=event.target.value;
     console.log(chooseVal);

     if(chooseVal===quz[index].ans){
        setScore(score+1)
     }
    }
    console.log(score)
    return(
    <div className="container">
        <div className="quiz">
        
            <div>
            <h1>Q:{quz[index].q}</h1>
        </div>
    <div className='option'>
        
        <input name='select' type="radio" onChange={handleInput} className='checkedValue' value={data[index].a}/>
        <p>A:{quz[index].a}</p>
         
         <input name='select' type="radio" onChange={handleInput} className='checkedValue' value={data[index].b}/>
        <p>B:{quz[index].b}</p>
        
        <input name='select'type="radio" onChange={handleInput} className='checkedValue' value={data[index].c}/>
        <p>C:{quz[index].c}</p>
        
        <input name='select'type="radio" onChange={handleInput} className='checkedValue' value={data[index].d}/>
        <p>D:{quz[index].d}</p>
     
     </div>
    </div>
    
    <div className='score'></div>
    <div className="btn1">
        <button id='next' onClick={next}>Next</button>
    </div>
    </div>

        )
 }
 export default Quiz;



