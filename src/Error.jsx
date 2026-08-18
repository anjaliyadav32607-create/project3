import React from 'react'
import { useNavigate } from 'react-router-dom'

const Error = () => {
    let a=useNavigate();
  return (
    <div className='M'>

        <div className='m'>
      <h1>404</h1>
      <h4>Oops! Page Not Found</h4>
      The page you're looking for doesn't exist <br></br>or has been moved.<br></br><br></br>
     
      <button onClick={()=>a('/')}><svg xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px" fill="#e9e9f0"><path d="M240-200h120v-240h240v240h120v-360L480-740 240-560v360Zm-80 80v-480l320-240 320 240v480H520v-240h-80v240H160Zm320-350Z"/></svg>Go to Home</button>
      <div className='oo'> 
        <img src='https://c8.alamy.com/comp/KABE3F/404-error-page-not-found-concept-and-a-broken-or-dead-link-symbol-KABE3F.jpg'></img></div>
  
      </div>
    </div>
  )
}

export default Error
