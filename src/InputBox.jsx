import styles from './InputBox.module.css'
import { Storage } from './storage';
import { useContext } from 'react';
import { useEffect } from 'react';

function InputBox()
{
   
     const {textboxvalue,settextboxvalue}=useContext(Storage);
     const {inpuboxvalue,setinputboxvalue}=useContext(Storage);
    
    return (
        <>
        <label  className="" id="label">{textboxvalue}</label>
        <input  id="input" value={inpuboxvalue} readOnly></input>
        </>
    );
     
}
export default InputBox
function settexatbox(e,textboxvalue)
{
 
}