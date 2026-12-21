import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router'
import axios from 'axios';
import Movie from './Movie';
import Showmovie from './Showmovie';

export default function Searchmovie() {
  
const [apidata,setApidata] =useState([]);
  let result =useParams()
  console.log(result)

  useEffect(()=>{
    console.log(result.movieNameUser, 'call api')

 const APIKEY ='e6c2a60c56aac746caee7ff20e93665d';

    console.log(apidata);

    let ansApi = axios.get(`https://api.themoviedb.org/3/search/movie?api_key=${import.meta.env.VITE_APIKEY}&language=en-US&query=${result.movieNameUser}&page=1`);

    ansApi.then(result=>{
      console.log(result.data.results);
      setApidata(result.data.results);
    })
  },[result.movieNameUser])



  return (
    // <div className='border p-3 w-6xl mx-auto mt-3 mb-3'>
    //   <h1 className='pt-3 pb-3  text-3xl uppercase text-center'>Search Movies Page:{result.movieNameUser}</h1>
    //   <div className='grid grid-cols-4 gap-3'>
    //     {
    //        apidata && apidata.map(val=>
    //          <Movie p1={val.title} p2={val.release_date} p3={val.poster_path} p4={val.id}/>
    //        )
    //       }
    //   </div>
    //   </div>
     <Showmovie title={"Search Movie Page :"+result.movieNameUser} data={apidata}/>
  )
}
