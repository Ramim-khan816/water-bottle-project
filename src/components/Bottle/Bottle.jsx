import React from 'react';
import './Botttle.css'

const Bottle = ({bottle}) => {
    console.log(bottle);
    
    return (
        <div className='card'>
            <img src={bottle.img} alt="" />
            <h1>Name : {bottle.name}</h1>
            <h3>
                price : {bottle.price}

                
            </h3>
            <h3>Avilable : {bottle.stock} bottles </h3>
            <button className='btn'>Buy Now</button>
        </div>
    );
};

export default Bottle;