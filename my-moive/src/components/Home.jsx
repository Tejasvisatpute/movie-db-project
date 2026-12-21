import React from 'react';
import useMyfunction from '../customhooks/useMyfunction';
import Showmovie from './Showmovie';
import apiPath from '../utilities/apiPath';
import '../css/style.css';

export default function Home() {

  let ansHook = useMyfunction(apiPath('popular'));

  return (
    <div className="home-page">
      <Showmovie
        title="Popular Movies"
        data={ansHook}
      />
    </div>
  );
}

// import React, { useEffect, useState } from 'react'
// import Movie from './Movie'
// import axios from 'axios'
// import useMyfunction from '../customhooks/useMyfunction';
// import Showmovie from './Showmovie';
// import apiPath from '../utilities/apiPath';



// export default function Home() {

//   // const APIKEY ='e6c2a60c56aac746caee7ff20e93665d';
//   let ansHook =useMyfunction(apiPath('popular'))
 
//   // console.log('comp rendered ',Math.random());

//   // const[apidata,setApidata] = useState([]);

//   // useEffect (()=>{
//   //   console.log('effect hook called ', Math.random());

//   //   const APIKEY ='e6c2a60c56aac746caee7ff20e93665d';

//   //   console.log(apidata);

//   //   let ansApi = axios.get(`https://api.themoviedb.org/3/movie/popular?api_key=${APIKEY}&language=en-US&page=1`);

//   //   ansApi.then(result=>{
//   //     console.log(result.data.results);
//   //     setApidata(result.data.results);
//   //   })

//   // },[]);



//   return (
//   //  
//   <Showmovie title="Popular Movies" data={ansHook}/>
//   )
// }
