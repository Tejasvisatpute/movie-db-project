import axios from 'axios';
import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router'
import Image from './Image';
import ErrorBoundary from '../Eb/ErrorBoundary';

export default function Singlemovie(id) {

let result =useParams();
console.log(result);
let [cast,setCast]= useState([]);
let [info,setInfo]=useState({})

async function getApidata(id) {

    //  const APIKEY ='e6c2a60c56aac746caee7ff20e93665d';

     let [result1,result2]= await Promise.all([
      axios.get(`https://api.themoviedb.org/3/movie/${id}?api_key=${import.meta.env.VITE_APIKEY}&language=en-US`),
      axios.get(`https://api.themoviedb.org/3/movie/${id}/credits?api_key=${import.meta.env.VITE_APIKEY}&language=en-US`)
     ]);
    //  console.log(result1);
    //  console.log(result1.data);
    setInfo(result1.data)
    //  console.log(result2);
     console.log(result2.data.cast)
  setCast(result2.data.cast)
}
useEffect(()=>{
  getApidata(result.movieid)
},[result.movieid])


  return (

    
   <div className='border p-3 w-6xl mx-auto mt-3 mb-3'>
   <h1 className='pt-3 pb-3  text-3xl uppercase text-center'>Movie Cast Info </h1>
   <div className='grid grid-cols-[35%_65%] gap-3 mb-4'>
    <div>
      <img src={"https://image.tmdb.org/t/p/w500"+info.poster_path} />
    </div>
    <div>
      <h1 className='text-3xl pt-3 pb-3'>{info.title}</h1>
      <p>Release Date :{info.release_date}</p>
      <p>Release Status :{info.status}</p>
      <p>Time:{info.runtime}min</p>
      <p>Rating :{info.vote_average}/10</p>
      <p>{info.overview}</p>
 </div>
 </div>
  <h1 className='pt-3 pb-3  text-3xl uppercase text-center mt-4'>Movie Cast Info </h1>
  <div className='grid grid-cols-8 gap-4'>
    {
      cast &&  cast.map(val=>
        <div className='border p-3 text-center'>
         {/* <img src ={"https://image.tmdb.org/t/p/w500"+val.profile_path}/> */}
         {/* <img src={`https://image.tmdb.org/t/p/w500${val.profile_path}`} /> */}
         <ErrorBoundary>
         <Image p1={val.profile_path}/>
         </ErrorBoundary>
         <h3 className='text-xl pt-3 pb-3'>{val.name}</h3>
      </div>

      )
    }

   </div>
   </div>
  )
}
