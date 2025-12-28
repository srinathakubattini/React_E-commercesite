
  // to display only the products details
import axios from 'axios';
import React, { useEffect, useState } from 'react'
import Loders from '../../Components/Loders';
export function Productsdetails() {
   
  let[product,setProduct]=useState([]);
  let[page,setPage]=useState(1);
 let limit=9;


  
    useEffect(()=>{
     async function fetchData(){
          let {data} = await axios.get("https://dummyjson.com/products?limit=100");
          console.log(data.products);
          setProduct(data.products);
     }
     fetchData();
    },[])

    let pagination = product.slice((page-1)*limit,page*limit);

  
  
  return (
    <>
     {pagination.length >0  ? <div className='row g-3 justify-content-center'>
        {pagination.map((item) => (
          <div key={item.id} className='col-12 col-sm-6 col-md-4 col-lg-3'>
            <div className="card h-100"  >
              <img 
                src={item.images} 
                className="card-img-top" 
                alt={item.title}
              />
              <div className="card-body d-flex flex-column">
                <h5 className="card-title">{item.title}</h5>
                <p className="card-text">
                  {item.description ? item.description.slice(0, 50) + "..." : item.description} 
                </p>
                <a href="#" className="btn btn-primary">
                  Go somewhere
                </a>
              </div>
            </div>
          </div>
        ))}
     </div> : <Loders/>}
        <div className='row justify-content-center'>
          {
            [1,2,3,4,5,6,7,8,9,10].map(btn=>
              <div className='col-1'>
                <button className='btn btn-primary mt-5 ' onClick={()=>setPage(btn)}>{btn}</button>
              </div>
            

          )
          }

        </div>
    </>
  )
}
export default Productsdetails;