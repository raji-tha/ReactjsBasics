import React from 'react'
import Home from './Home'
import "../App.css"
// 2
const style={
  background:"red"
}

const Navbar = ({obj}) => {      
  return (
    <div>Navbar
      {/* 1 */}
      <h1 style={{background:"red"}}>hello nav!</h1>
        <Home obj={obj}/>

        {/* 2 */}
        <h2 style={style}>hello internal</h2>

        <h3 className='heading'>hello class</h3>
    </div>
  )
}

export default Navbar