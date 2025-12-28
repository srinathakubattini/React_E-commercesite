import React, { useEffect } from 'react'
import { useState } from 'react';
import axios from 'axios';
import Loders from '../../Components/Loders';
export function Productscategory() {
   let[products,setProducts]=useState([]);

   let[search,setSearch]=useState("");
   
let[category,setCategory]=useState("");

let[categlist,setCateglist]=useState([]);

let[page,setPage]=useState(1);

let[totalProductsNumber,setTotalProductsNumber]=useState(0);

let perpage=10;

useEffect(()=>{
    async function category(){
        let {data} = await axios.get("https://dummyjson.com/products/category-list");
        console.log(data)
        setCateglist(data)


    }
    category();
},[])


useEffect(()=>{
    async function renderproducts(){
       let url;
       try {
        if (category) {
            url=`https://dummyjson.com/products/category/${category}`;
        } else if(search){
            url=`https://dummyjson.com/products/search?q=${search}`;
        }else{
            url=`https://dummyjson.com/products?limit=100`;
        }

        let {data}=await axios.get(url);
        console.log(data);
        let allproducts=data.products || []
        setTotalProductsNumber(allproducts.length);
         
        let pagination = allproducts.slice((page-1)*perpage,page*perpage);
        setProducts(pagination);

       } catch (error) {
        console.log(error.response)
       }
    }
    renderproducts();
},[page,category,search]);

let viewProductbtn=Math.ceil(totalProductsNumber/perpage);
  return (
    <>
     <div className="row justify-content-between">
        {/* {searchbar} */}
        <div className="col-5 w-3">
            <input type="text"  className="form-control" placeholder="Search products..." 
             value={search}
             onChange={(e)=>{
                setPage(1)
                setCategory("")
                setSearch(e.target.value)
             }}
            />
        </div>
        {/* {category filter} */}
        <div className="col-5 w-3">
            <select name="" id="" className="form-control text-center"
            onChange={(e)=>{
                    setPage(1);
                    setSearch("");
                    setCategory(e.target.value);
                }}>
                <option value="ALL CATEGORIES">ALL CATEGORIES</option>
                
                {
                    categlist.map((category,index)=>(
                        <option key={index} value={category}>{category}</option>
                    ))
                }
            </select>
        </div>
     </div>

     {products.length > 0 ? <div className="row my-5">
           
           {products.map(item=>(
                // <div className="col-12 col-md-4 col-lg-3 mb-4 h-100" key={item.id}>
                //     <div className="card p-4">
                //         <h1>{item.title}</h1>
                //         <img src={item.thumbnail} alt="" />
                //         <p>{item.description ? item.description.slice(0,50)+"...": item.description}</p>
                //     </div>
                // </div>
               
                <div key={item.id} className='col-12 col-md-4 col-lg-3 mb-3 h-50'>
                    <div className="card p-4" >
                     <img
                       src={item.thumbnail}
                       className="card-img-top"
                       alt="card"
                     />
                     <div className="card-body">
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


            ))
           } 
        
     </div> : <Loders/> }
     
     {/* pagination buttons */}
        {
            viewProductbtn > 1 && (
                <div className="row justify-content-center">
                    {Array.from({length:viewProductbtn} , (_,i)=> i+1).map(btn =>(
                       <div className="col-1 mt-5">
                           <button className={`btn ${page === btn ? 'btn-primary' : 'btn-outline-primary'}`} onClick={()=>setPage(btn)}>{btn}</button>
                       </div>
                    ))}
                </div>
            )
        }

     
    </>
  )
}
export default Productscategory;