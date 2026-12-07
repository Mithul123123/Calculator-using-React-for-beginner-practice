import styles from './BtnBox.module.css';
import { Storage } from './storage';
import React,{useContext,useEffect, useRef, useState} from 'react';
//import InputBox from './InputBox';
let operatorx;
let preoperator=" ";
function ButtonBox()
{
    let changedot=useRef(0);
    let minuscount=useRef(0);
    
    const [count,setcount]=useState(0);
    const {textboxvalue,settextboxvalue}=useContext(Storage);
    const {inpuboxvalue,setinputboxvalue}=useContext(Storage);
    useEffect(()=>{console.log(textboxvalue)},[textboxvalue]);
    //useEffect(()=>{setinputboxvalue(()=>prevalue+inpuboxvalue)},[count]);
    return (
        <>
        <div className={styles.btncontainer}>
            <div className={styles.set1}>
                <button onClick={()=>{removechar(setinputboxvalue,inpuboxvalue)}} className={styles.btn} id="btn_close">➡️</button>
                <button onClick={()=>allclear(setinputboxvalue,settextboxvalue,minuscount,changedot)} className={styles.btn} id="btn_CE">CE</button>
                <button onClick={()=>{minusclick(setinputboxvalue,inpuboxvalue,minuscount)}} className={styles.btn}id="btn_minus">-(x)</button> 
                <button onClick={()=> operatorClick(minuscount,changedot,inpuboxvalue,setinputboxvalue,textboxvalue,settextboxvalue,"➕")} className={styles.btn} id="btn_add">➕</button>   
            </div>
            <div className={styles.set1}>
                 <button onClick={(e)=>numberclick(e,inpuboxvalue,setinputboxvalue,setcount,count)} value={1} className={styles.btn} id="btn1">1</button>
                <button onClick={(e)=>numberclick(e,inpuboxvalue,setinputboxvalue,setcount,count)} value={2} className={styles.btn} id="btn2">2</button>
                <button onClick={(e)=>numberclick(e,inpuboxvalue,setinputboxvalue,setcount,count)} value={3} className={styles.btn} id="btn3">3</button> 
                <button onClick={()=> operatorClick(minuscount,changedot,inpuboxvalue,setinputboxvalue,textboxvalue,settextboxvalue,"➖")} className={styles.btn} id="btn_sub">➖</button> 
            </div>
            <div className={styles.set1}>
                 <button onClick={(e)=>numberclick(e,inpuboxvalue,setinputboxvalue,setcount,count)} value={4} className={styles.btn} id="btn4">4</button>
                <button onClick={(e)=>numberclick(e,inpuboxvalue,setinputboxvalue,setcount,count)} value={5} className={styles.btn} id="btn5">5</button>
                <button onClick={(e)=>numberclick(e,inpuboxvalue,setinputboxvalue,setcount,count)} value={6} className={styles.btn} id="btn4">6</button> 
                <button onClick={()=> operatorClick(minuscount,changedot,inpuboxvalue,setinputboxvalue,textboxvalue,settextboxvalue,"✖️")} className={styles.btn} id="btn_multi">✖️</button> 
            </div>
            <div className={styles.set1}>
                 <button onClick={(e)=>numberclick(e,inpuboxvalue,setinputboxvalue,setcount,count)} value={7} className={styles.btn} id="btn7">7</button>
                <button onClick={(e)=>numberclick(e,inpuboxvalue,setinputboxvalue,setcount,count)} value={8} className={styles.btn} id="btn8">8</button>
                <button onClick={(e)=>numberclick(e,inpuboxvalue,setinputboxvalue,setcount,count)} value={9} className={styles.btn} id="btn9">9</button> 
                <button onClick={ ()=>operatorClick(minuscount,changedot,inpuboxvalue,setinputboxvalue,textboxvalue,settextboxvalue,"➗")} className={styles.btn} id="btn_div">➗</button> 
            </div>
             <div className={styles.set1}>
                 <button onClick={(e)=>numberclick(e,inpuboxvalue,setinputboxvalue,setcount,count)} value={0} className={styles.btn} id="btn0">0</button>
                <button onClick={(e)=>dotclick(e,changedot,setinputboxvalue,setcount,count,inpuboxvalue)} value="." className={styles.btn} id="btn_dot">.</button>
                <button onClick={()=>equalClick(minuscount,changedot,inpuboxvalue,setinputboxvalue,textboxvalue,settextboxvalue)} className={styles.btn} id={styles.btn_equal}>🟰</button> 
                
            </div>
        </div>
        </>
    );
    
}
export default ButtonBox
 let x=0;
function numberclick(e,inpuboxvalue,setinputboxvalue,setcount,count)
{
   

setinputboxvalue(()=>inpuboxvalue+e.target.value);
setcount(()=>count+1);




}
//dotclick
function dotclick(e,changedot,setinputboxvalue,setcount,count,inpuboxvalue)
{
   
 

if(changedot.current==0)
{
setinputboxvalue(()=>inpuboxvalue+e.target.value);
setcount(()=>count+1);
changedot.current++;

}
}
//operator click
function operatorClick(minuscount,changedot,inpuboxvalue,setinputboxvalue,textboxvalue,settextboxvalue,operator)
{
    if(inpuboxvalue!="-")
    {
    settextboxvalue(()=>inpuboxvalue);
    setinputboxvalue(()=>0);
    changedot.current=0;
    operatorx=operator;
    //inner function
    function checkpreoperator()
    {
        if(preoperator=="➕")
    {
     settextboxvalue(()=>Number(textboxvalue)+Number(inpuboxvalue));
    }
    else if (preoperator=="➖")
    {
    settextboxvalue(()=>Number(textboxvalue)-Number(inpuboxvalue));
    }
    else if(preoperator=="➗")
    {
    if(inpuboxvalue==0)
       {
        settextboxvalue(()=>Number(textboxvalue)/1);
       }
       else if(textboxvalue==0)
       {
        settextboxvalue(()=>1/Number(inpuboxvalue)*Number(inpuboxvalue)*Number(inpuboxvalue));
       }
       else
       {
        settextboxvalue(()=>Number(textboxvalue)/Number(inpuboxvalue));
       }
    }
    else if(preoperator=="✖️")
    {
      
            if(inpuboxvalue==0)
       {
        settextboxvalue(()=>Number(textboxvalue)*1);
       }
       else if(textboxvalue==0)
       {
        settextboxvalue(()=>1*Number(inpuboxvalue));
       }
       else
       {
        settextboxvalue(()=>Number(textboxvalue)*Number(inpuboxvalue));
       }
        
    }
    }
    //end of inner
    if(operator=="➕")
    {
     checkpreoperator();
     if(preoperator==" ")
     {
       settextboxvalue(()=>Number(textboxvalue)+Number(inpuboxvalue));
     }
     
    }
    else if (operator=="➖")
    {
        
     checkpreoperator();
     if(preoperator==" ")
     {
       settextboxvalue(()=>Number(textboxvalue)-Number(inpuboxvalue));
     }
    }
    else if(operator=="➗")
    {
        
     checkpreoperator();
     if(preoperator==" ")
     {
       if(inpuboxvalue==0)
       {
        settextboxvalue(()=>Number(textboxvalue)/1);
       }
       else if(textboxvalue==0)
       {
        settextboxvalue(()=>1/Number(inpuboxvalue)*Number(inpuboxvalue)*Number(inpuboxvalue));
       }
       else
       {
        settextboxvalue(()=>Number(textboxvalue)/Number(inpuboxvalue));
       }
     }
    }
    else if(operator=="✖️")
    {
       
       checkpreoperator();
     if(preoperator==" ")
     {
       if(inpuboxvalue==0)
       {
        settextboxvalue(()=>Number(textboxvalue)*1);
       }
       else if(textboxvalue==0)
       {
        settextboxvalue(()=>1*Number(inpuboxvalue));
       }
       else
       {
        settextboxvalue(()=>Number(textboxvalue)*Number(inpuboxvalue));
       }
            
        
     }
    }
    preoperator=operator;
     minuscount.current=0;
}
}
//equal button

function equalClick(minuscount,changedot,inpuboxvalue,setinputboxvalue,textboxvalue,settextboxvalue)
{
    
    
    if(operatorx=="➕")
    {
    settextboxvalue(()=>Number(textboxvalue)+Number(inpuboxvalue));
   
    }
    else if (operatorx=="➖")
    {
     settextboxvalue(()=>Number(textboxvalue)-Number(inpuboxvalue));
    }
    else if(operatorx=="➗")
    {
     settextboxvalue(()=>Number(textboxvalue)/Number(inpuboxvalue));
    }
    else if(operatorx=="✖️")
    {
     settextboxvalue(()=>Number(textboxvalue)*Number(inpuboxvalue));
    }
    setinputboxvalue(()=>0);
    changedot.current=0;
    operatorx=null;
    preoperator=" ";
    minuscount.current=0;
    
}
//minus click
function minusclick(setinputboxvalue,inpuboxvalue,minuscount)
{
    if(minuscount.current==0 && inpuboxvalue=="0")
    {
      setinputboxvalue(()=>"-");
      minuscount.current++;
    }

}
//clear all
function allclear(setinputboxvalue,settextboxvalue,minuscount,changedot)
{
  setinputboxvalue(()=>0);
  settextboxvalue(()=>0)
  changedot.current=0;
  operatorx=null;
  preoperator=" ";
  minuscount.current=0;

}
//remove char
function removechar(setinputboxvalue,inpuboxvalue)
{
    
    let newvalue;
    if(inpuboxvalue!=0)
    {
       newvalue=String(inpuboxvalue).slice(0,-1);
       setinputboxvalue(()=>Number(newvalue));
    }
}

