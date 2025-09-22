import React from 'react';
import resume from '../assets/resume.pdf';

const Resume = () => {
  return (
    <section className="section resume">
      <h1>Resume</h1>
      <p>Download my resume:</p>
      <a href={resume} download className="resume-button">Download PDF</a>
    </section>
  );
};

export default Resume;
