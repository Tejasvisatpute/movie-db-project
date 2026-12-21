import React from 'react'
import axios from 'axios';
import Movie from './Movie';
import { useState,useEffect } from 'react';
import useMyfunction from '../customhooks/useMyfunction';
import Showmovie from './Showmovie';
import apiPath from '../utilities/apiPath';

export default function Toprated() {

    //  const APIKEY ='e6c2a60c56aac746caee7ff20e93665d';
      let ansHook = useMyfunction(apiPath('top_rated'));


//  console.log('comp rendered ',Math.random());

//   const[apidata,setApidata] = useState([]);

//   useEffect (()=>{
//     console.log('effect hook called ', Math.random());

//     const APIKEY ='e6c2a60c56aac746caee7ff20e93665d';

//     console.log(apidata);

//     let ansApi = axios.get(`https://api.themoviedb.org/3/movie/top_rated?api_key=${APIKEY}&language=en-US&page=1`);

//     ansApi.then(result=>{
//       console.log(result.data.results);
//       setApidata(result.data.results);
//     })

//   },[]);
  
  return (
  //  <div className='border p-3 w-6xl mx-auto mt-3 mb-3'>
  //  <h1 className='pt-3 pb-3  text-3xl uppercase text-center'>Toprated Movies</h1>
  //  <div className='grid grid-cols-4 gap-3'>
  //    {
  //       ansHook && ansHook.map(val=>
  //         <Movie p1={val.title} p2={val.release_date} p3={val.poster_path} p4={val.id}/>
  //       )
  //      }
  //  </div>
  //  </div>
  <Showmovie title="Toprated Movies" data={ansHook}/>
  )
}
