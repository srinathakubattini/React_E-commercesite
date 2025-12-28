import React from 'react'
// import Productsdetails from '../Features/products/ProductsDetails';
import Productscategory from '../Features/products/Productscategory';


export  function Products() {
  return (
    <>
     <div className='container mt-5'>
        {/* <Productsdetails/> */}
        <Productscategory/>
     </div>
    </>
  )
}
export default Products;