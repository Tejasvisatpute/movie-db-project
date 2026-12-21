import React from 'react'
import ReactDOM from 'react-dom/client'
import movieRoute from './routes/movieRoute';
import './css/style.css'
// import './index.css'
// import App from './App.jsx'

 const target =ReactDOM.createRoot(document.getElementById('root'));
  console.log(target);

  target.render(movieRoute)
