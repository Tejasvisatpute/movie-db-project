import axios from 'axios';
import React, { useEffect, useMemo, useState } from 'react'

export default function Parent1() {
    console.log('called ',Math.random());
    let [info,setInfo] =useState([]);
    let [count,setCount]= useState([0]);
    let [discount,setDiscount] =useState([20]);

    useEffect(()=>{
        console.log('effect called ',Math.random());
        axios.get('https://fakestoreapi.com/product/')
        .then(res=>{
            console.log(res.data)
            setInfo(res.data)
        })
    },[])

    let totalPriceFromMemo = useMemo(()=>{
        console.log('calc start');
        let productAmount =10000;
        let productDiscount =discount/100;
        let discountValue = productAmount * productDiscount;
        let finalPrice =productAmount -discountValue;
        let quantity =15;
        let totalPrice =quantity* finalPrice;
        console.log('totalPrice',totalPrice);

        console.log('calc end ')
        return totalPrice;
    },[discount])
  return (
     <div className='border p-3 w-6xl mx-auto mt-3 mb-3'>
        <h1 className='pt-3 pb-3 text-3xl uppercase text-center'>MEMO function</h1>
        <h2>AFTER useMEMO :: {totalPriceFromMemo}</h2>
        <h2>COUNT :{count}</h2>
        <button className='border' onClick={()=>{setCount(count+1)}}>Enter</button>
        <button className='border' onClick={()=>{setDiscount(discount+5)}}>Enter Discount</button>
        <div className='grid grid-cols-4 gap-4'>
            {
                info && info.map(val=>
                    <div>{val.title}</div>
                )
            }

        </div>

        </div>
  )
}
