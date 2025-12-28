import { useEffect, useState } from "react"
// import Loders from "./Components/Loders"
import Displayui from "./Layout/Displayui"

import { Login } from "./Features/authincatgion/Login"
// import { Signup } from "./Features/authincatgion/Signup"
// import { useState } from "react"
export function App() {
  // let[form,setForm]=useState("");
  //     let content;
  //  if(form.toLowerCase()==="login"){
  //      content=<Login/>
  //  }
  //  else if(form.toLowerCase()==="signup"){
  //     content=<Signup/>
  //  }  
  //  else{
  //    content="Kindly enter the value"
  //  }

    //  let[form,setform]=useState("")
    //  let[loader,setloader]=useState(false)

    //  useEffect(()=>{
    //   setTimeout(()=>{
    //     setform(<Login/>)
    //     setloader(true)
    //   },5000)
    //  },[])
  return (
    <>
      {/* <center>
        <h1>Authincatgion Form</h1>
        <input type="text" placeholder="Enter Login or Signup" value={form}
        onChange={(e)=>setForm(e.target.value)} />
        <div>
          {content}
        </div>

      </center> */}
     <div>
      {/* <Loders/> */}
        {/* {form ? form : <Loders/>} */}



      <Displayui/>
        
     </div>


    </>
  )
}

export default App
