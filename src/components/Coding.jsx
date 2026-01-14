import React from 'react'
import py from "../img/python.png"
import dj from "../img/django1.png"
import flask from "../img/flask.png"
import react from "../img/react.png"
import mongodbdb from "../img/mongodb.png"
import sql from "../img/sql2.png"
import html from "../img/html.jpg"
const Coding = () => {
  return (
    <div className='coding' id="profiles">
         <h1 className='heading'>Technical Skills</h1>
         <div className='profiles'>
            <div className='item'><a href="#contact"><img src={py}/></a></div>
            <div className='item'><a href="#1"><img src={dj}/></a></div>
            <div className='item'><a href="#2"><img src={flask}/></a></div>
            <div className='item'><a href="#3"><img src={react}/></a></div>          
            <div className='item'><a href="#4"><img src={mongodbdb}/></a></div>
             <div className='item'><a href="#5"><img src={sql}/></a></div>
              <div className='item'><a href="#6"><img src={html}/></a></div>
         </div>
    </div>
  )
}

export default Coding