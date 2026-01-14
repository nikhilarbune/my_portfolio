import React, { useContext } from 'react'
import { ThemeContext } from '../context/ThemeContext';

const Work = () => {
  const {theme} = useContext(ThemeContext);
  return (
    <div class='education1' id="education">
      <h1 className='heading'>About</h1>
      <div className={`box ${theme?"cool":"warm"}`}>
         <div className='first'>
           <span>Hi, I am Nikhil Arbune<br></br>

Enthusiastic Full Stack Developer (Fresher) with a strong foundation in Python, JavaScript, HTML, CSS, and hands-on experience with backend frameworks such as Flask, Django.Familiar with SQL OR NoSQL
databases and building responsive, user-friendly web applications. A quick learner with good problem-solving skills
and a passion for developing efficient, real-world solutions while continuously improving technical expertise.</span>
         </div >
      </div> 
    </div>
  )
}

export default Work