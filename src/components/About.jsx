import React from 'react';

const About = () => {
    const profilePic = 'https://th.bing.com/th/id/OIP.WCM4id5IFAmsHUJIWAPa3gHaEK?w=313&h=150&c=6&o=7&pid=1.7&rm=3';
  return (
    <section className="section about">
      <h1>About Me</h1>
      <div className="about-content">
        <img src={profilePic} alt="Profile" />
        <p>
          Hi! I am Aditya, a passionate React Developer. I create modern, responsive web applications and enjoy building interactive UIs.
        </p>
      </div>
    </section>
  );
};

export default About;
