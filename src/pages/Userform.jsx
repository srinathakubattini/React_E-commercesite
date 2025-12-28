import React from 'react'
import Signup from '../Features/authincatgion/Signup';
import { useState } from 'react';
import Login from '../Features/authincatgion/Login';
export  function Userform() {
  let[state,setState]=useState(false);
  return (
    <>
      <center >
         <section className="vh-100 bg-light" >
           <div className="container h-100">
             <div className="row d-flex justify-content-center align-items-center h-100">
               
         
               <div className="col-lg-12 col-xl-11">
                 <div className="card text-black" style={{borderRadius: "25px"}}>
                  
                   <div className="card-body p-md-5">
                       <div className='row mb-3 gap-2'>
                          <button className='btn btn-secondary col-2'onClick={()=>{setState(false)}}>Login</button>
                          <button className='btn btn-primary text-white col-2 'onClick={()=>{setState(true)}}>Signup</button>
                       </div>
                     <div className="row justify-content-center">
                      
                        {/* <Signup/> */}
                       {/* {Signup Form} */}
                       {state ? <Signup/> :  <Login/>} 
                       
                       <div className="col-md-10 col-lg-6 col-xl-7 d-flex align-items-center order-1 order-lg-2">
                          
                         <img src="https://mdbcdn.b-cdn.net/img/Photos/new-templates/bootstrap-registration/draw1.webp"
                           className="img-fluid" alt="Sample image"/>
         
                       </div>
                     </div>
                   </div>
                 </div>
               </div>
             </div>
           </div>
         </section>
      </center>
    </>
  )
}
export default Userform;