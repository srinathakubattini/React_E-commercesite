import React from 'react'
import Header from '../components/Header.jsx'
import Footer from '../components/Footer.jsx';
// import Carsuole from '../components/Carsuole.jsx';
import Applyrouter from '../RouterDOM/Applyrouter.jsx';
import { useLocation } from 'react-router-dom';
export  function Displayui() {

  let location= useLocation()
  let hidelayout=['/']
  let showlayout=hidelayout.includes(location.pathname.toLowerCase())
  return (
    <>  
       {!showlayout && <Header/>}
        {/* {!showlayout && <Carsuole/>} */}
       <Applyrouter/>
        {!showlayout && <Footer/>}
    </>
  )
}
export default Displayui;
