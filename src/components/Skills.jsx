import React from 'react';

const skills = ["HTML", "CSS", "JavaScript", "React", "Node.js", "Python"];

const Skills = () => {
  return (
    <section className="section skills">
      <h1>Skills</h1>
      <ul className="skills-list">
        {skills.map((skill, index) => (
          <li key={index}>{skill}</li>
        ))}
      </ul>
    </section>
  );
};

export default Skills;
