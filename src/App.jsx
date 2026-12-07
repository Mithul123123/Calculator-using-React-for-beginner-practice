import { useState } from 'react'
import ButtonBox from './BtnBox'
import styles from './App.module.css'
import InputBox from './InputBox'
import { Storage } from './storage'

function App() {
 const [textboxvalue,settextboxvalue]=useState(0);
 const [inpuboxvalue,setinputboxvalue]=useState(0);
  
  return (
    <>
      <div className={styles.container}>
        < Storage.Provider value={{textboxvalue,settextboxvalue,inpuboxvalue,setinputboxvalue}}>
           <InputBox></InputBox>
            <ButtonBox></ButtonBox>
        </Storage.Provider>
            
      </div>
    </>
  )
}

export default App
