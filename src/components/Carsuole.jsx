import React from 'react'
import pixel1 from '../assets/pixel1.jpeg';
import pixel2 from '../assets/pixel2.jpeg';
import pixel3 from '../assets/pixel3.jpeg';

export function Carsuole() {
  return (
    <>
       <div
              
         id="carouselExampleAutoplaying"
         className="carousel slide"
         data-bs-ride="carousel"
       >
         <div className="carousel-inner">
       
           <div className="carousel-item active">
             <img
               style={{height:'450px'}}       
               src={pixel3}
               className="d-block w-100"
               alt="Slide 1"
             />
           </div>
       
           <div className="carousel-item">
             <img
             style={{height:'450px', objectFit: 'cover'}}
               src={pixel2}
               className="d-block w-100"
               alt="Slide 2"
             />
           </div>
       
           <div className="carousel-item">
             <img
             style={{height:'450px', objectFit: 'cover'}}
               src={pixel1}
               className="d-block w-100"
               alt="Slide 3"
             />
           </div>
       
         </div>
       
         <button
           className="carousel-control-prev"
           type="button"
           data-bs-target="#carouselExampleAutoplaying"
           data-bs-slide="prev"
         >
           <span
             className="carousel-control-prev-icon"
             aria-hidden="true"
           ></span>
           <span className="visually-hidden">
             Previous
           </span>
         </button>
       
         <button
           className="carousel-control-next"
           type="button"
           data-bs-target="#carouselExampleAutoplaying"
           data-bs-slide="next"
         >
           <span
             className="carousel-control-next-icon"
             aria-hidden="true"
           ></span>
           <span className="visually-hidden">
             Next
           </span>
         </button>
       
       </div>
       
           
    </>
  )
}
export default Carsuole;