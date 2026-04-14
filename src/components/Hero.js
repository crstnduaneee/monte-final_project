import React from 'react';

const Hero = () => {
  return (
    <section className="text-center py-20 bg-gradient-to-r from-blue-500 to-cyan-400 text-white">
      <h1 className="text-4xl font-bold">Hi, I'm Cristan Duane 👋</h1>
      <p className="mt-4 text-lg">
        Aspiring Web Developer | React & JavaScript Learner
      </p>

      <a href="#contact">
        <button className="mt-6 bg-white text-blue-500 px-6 py-2 rounded">
          Contact Me
        </button>
      </a>
    </section>
  );
};

export default Hero;