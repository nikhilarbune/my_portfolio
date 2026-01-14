import React from 'react';
import P4 from "../img/p1.png"
import P1 from "../img/p5.png"
import P2 from "../img/p6.png"
import Arrow from '../img/arrow.png';

const Card = ({ title, imageSrc, altText, projectType, link }) => {
  return (
    <div className="card">
      <div className="title">
        <img className="project-img " src={imageSrc} alt={altText} />
      </div>
      <div className="icon"></div>
      <div className="features">
        <ul>
          <li>
            <h2>{title}</h2>
          </li>
          <li>
            {projectType} <img src={Arrow} alt="." />
          </li>
        </ul>
        <a href={link} className="btn">
          Check it out
        </a>
      </div>
    </div>
  );
};

const Projects = () => {
  const projects = [
    {
      title: 'Weather Application',
      imageSrc: P4,
      altText: 'Weather Application',
      projectType: 'Web Development',
      link: 'https://niks-weather-application.vercel.app/',
    },
    {
      title: 'Random_Quotes_Generator',
      imageSrc: P1,
      altText: 'Random_Quotes_Generator',
      projectType: 'Web Development',
      link: 'https://github.com/nikhilarbune/Random_Quotes_Generator',
    },
    {
      title: 'Flask_MongoDB_CRUD',
      imageSrc: P2,
      altText: 'Flask_MongoDB_CURD',
      projectType: 'Web Development',
      link: 'https://github.com/nikhilarbune/Flask_MongoDB_CURD/tree/master',
    }
  ];

  return (
    <div id="project">
      <h1 className="heading">My Projects</h1>
      <div className="p-container">
        {projects.map((project, index) => (
          <Card key={index} {...project} />
        ))}
      </div>
    </div>
  );
};

export default Projects;
