import React from 'react'

const Map7 = () => {
    const products = [
        { name: "Laptop", price: 1000 },
        { name: "Phone", price: 500 }
      ];
      
    //   const updatedProducts = products.map(product => ({
    //     ...product,
    //     price: product.price * 1.1   //for increased by 10 %

    //     // ...product,
    //     // price: product.price * 0.9   //for decreased by 10%
    //   }));

  return (
    <div>
        {products.map(function(elem){
            
            
            return <div>
                <p>{elem.price*1.1}</p>
            </div>

        })}
    </div>
  )
}

export default Map7
