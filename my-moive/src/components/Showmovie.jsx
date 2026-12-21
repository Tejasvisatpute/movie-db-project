
import React from 'react';
import Movie from './Movie';

export default function Showmovie(props) {
  return (
    <div className="movie-section">

      <h1 className="movie-heading">
        {props.title}
      </h1>

      <div className="movie-container">
        {
          props.data &&
          props.data.length > 0 &&
          props.data.map(val =>
            <Movie
              key={val.id}
              p1={val.title}
              p2={val.release_date}
              p3={val.poster_path}
              p4={val.id}
            />
          )
        }
      </div>

    </div>
  );
}



// import React from 'react'
// import Movie from './Movie'

// export default function Showmovie(props) {
//   return (
//       <div className='border p-3 w-6xl mx-auto mt-3 mb-3'>
//       <h1 className='pt-3 pb-3  text-3xl uppercase text-center'>{props.title}</h1>
//       <div className='grid grid-cols-4 gap-3'>
//         {
//            props.data && props.data.length>0  && props.data.map(val=>
//              <Movie p1={val.title} p2={val.release_date} p3={val.poster_path} p4={val.id}/>
//            )
//           }
//       </div>
//       </div>
//   )
// }
