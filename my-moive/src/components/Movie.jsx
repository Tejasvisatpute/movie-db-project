
import React from 'react';
import { Link } from 'react-router';

export default function Movie(props) {
  return (
    <figure className="movie-card">

      <img
        src={"https://image.tmdb.org/t/p/w500" + props.p3}
        alt={props.p1}
      />

      <div className="movie-details">

        <h3>{props.p1}</h3>

        <p>{props.p2}</p>

        <p className="movie-link">
          <Link to={"/single-movie/" + props.p4}>
            View Movie
          </Link>
        </p>

      </div>
    </figure>
  );
}




// import React from 'react'
// import { Link } from 'react-router'

// export default function Movie(props) {
//   return (
//     <figure>
//         <img src={"https://image.tmdb.org/t/p/w500"+props.p3}/>
//         <h3 className='pt-2 pb-2'>{props.p1}</h3>
//         <p>{props.p2}</p>
//         <p className='pt-2 pb-2'>
//             <Link to={"/single-movie/"+props.p4} className='bg-gray-700 text-amber-50 ps-3 pe-3 pt-1 pb-1'>
//             View Movie
//             </Link>
//         </p>
//     </figure>
//   )
// }
