import React, { useState } from 'react'
import { Useremail, Usermobile, Username, Userpass } from '../Regex/Regularexp';
import { useNavigate } from 'react-router-dom';
export function Signup() {
  let navigate=useNavigate();
  let[formData,setFormData]=useState({
    name:"",
    pass:"",
    email:"",
    mobile:""
  });
  let[mssg,setMssg]=useState("");
  let namePattern= /^[A-Za-z]{3,8}$/;
  let emailPattern=/^[a-zA-Z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,4}$/;
  let passPattern=/^(?=.*[A-Za-z])(?=.*\d)(?=.*[@$!%*#?&])[A-Za-z\d@$!%*#?&]{8,}$/;
  let mobilePattern=/^[6-9][0-9]{9}$/;

 function handleChange(e){
    let{name,value}=e.target;
    setFormData({...formData,[name]:value})
  }
  

  function handleSubmit(){
      let{name,email,pass,mobile}=formData;
      if(!name ||!email ||!pass ||!mobile){
         return setMssg("kindly enter the details required filed")
      }
      if(!namePattern.test(name)){
        return setMssg("invalid name")
      }
      if(!emailPattern.test(email)){
        return setMssg("invalid email")
      } 
      if(!passPattern.test(pass)){
        return setMssg("invalid password")
      }
      if(!mobilePattern.test(mobile)){
        return setMssg("invalid mobile number")
      }

       try {
        setTimeout(() => {
          navigate("/Home")
        }, 3000);
       } catch (error) {
        console.log(error);
        
       }






      //  if(Username(name)){
      //        setErrname("")
      //  }else{
        
      //   setErrname("kindly enter the details required filed")
      //  }

      //  if(Useremail(email)){
      //        setErremail("")
      //  }else{
        
      //   setErremail("kindly enter the details required filed")
      //  }

      //  if(Userpass(pass)){
      //        setErrpass("")
      //  }else{
        
      //   setErrpass("kindly enter the details required filed")
      //  }

      //  if(Usermobile(mobile)){
      //        setErrmobile("")
      //  }else{
        
      //   setErrmobile("kindly enter the details required filed")
      //  }

      

  }

  return (
    <>
        {/* <h1 className="border rounded bg-warning p-3">Signup</h1> */}
        <div className="col-md-10 col-lg-6 col-xl-5 order-2 order-lg-1 ">
          <p className="text-center h1 fw-bold mb-5 mx-1 mx-md-4 mt-4">Sign up</p>
          <form className="mx-1 mx-md-4">
            <div className="d-flex flex-row align-items-center mb-4">
              <i className="fas fa-user fa-lg me-3 fa-fw"></i>
              <div data-mdb-input-init className="form-outline flex-fill mb-0">
                <label className="form-label" htmlFor="form3Example1c">Your Name</label>
                <input type="text" id="form3Example1c" className="form-control" name='name' value={formData.name} onChange={handleChange} />
                {/* <b className="text-danger">{errname}</b> */}
              </div>
            </div>
            <div className="d-flex flex-row align-items-center mb-4">
              <i className="fas fa-envelope fa-lg me-3 fa-fw"></i>
              <div data-mdb-input-init className="form-outline flex-fill mb-0">
                <label className="form-label" htmlFor="form3Example1c">Your Email</label>
                <input type="email" id="form3Example3c" className="form-control"  name='email' value={formData.email} onChange={handleChange}/>
               
              </div>
            </div>
            <div className="d-flex flex-row align-items-center mb-4">
              <i className="fas fa-lock fa-lg me-3 fa-fw"></i>
              <div data-mdb-input-init className="form-outline flex-fill mb-0">
                <label className="form-label" htmlFor="form3Example1c">Password</label>
                <input type="password" id="form3Example4c" className="form-control"  name='pass' value={formData.pass} onChange={handleChange}/>
              
              </div>
            </div>
            <div className="d-flex flex-row align-items-center mb-4">
              <i className="fas fa-key fa-lg me-3 fa-fw"></i>
              <div data-mdb-input-init className="form-outline flex-fill mb-0">
                <label className="form-label" htmlFor="form3Example1c" >Mobile number</label>
                <input type="text" id="form3Example4cd" className="form-control"  name='mobile' value={formData.mobile} onChange={handleChange}/>
                
              </div>
            </div>
            <div className="form-check d-flex justify-content-center mb-5">
              <input className="form-check-input me-2" type="checkbox" value="" id="form2Example3c" />
              <label className="form-check-label" htmlFor="form2Example3c">

                I agree all statements in <a href="#!">Terms of service</a>
              </label>
            </div>
            
            <div className="d-flex justify-content-center mx-4 mb-3 mb-lg-4">
              <button  type="button" data-mdb-button-init data-mdb-ripple-init className="btn btn-primary btn-lg" onClick={handleSubmit}>Login</button>
            </div>   
            {mssg && <div className='alert alert-danger'>{mssg}</div>}

            {/* <div className='border p-3 '>
              name:{name}
            email:{email}
            pass:{pass}
            mobile:{mobile}
            </div> */}
          </form>
        </div>
        </>
    
  )
}
export default Signup;    