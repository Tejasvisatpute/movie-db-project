import React from 'react'

export default function Image({p1}) {

    //let {p1} = props
    // console.log(p1)
    if (p1 === null){
        throw new Error('Imagepath is null')
    }

  return (
   <img src= {"https://image.tmdb.org/t/p/w500"+p1}  />
  )
}
