import React from 'react';

const Projects = () => {
  return (
    <section id="projects" className="bg-white dark:bg-gray-800 p-5 rounded-xl shadow">
      <h2 className="text-2xl font-bold text-blue-600">Projects</h2>

      <div className="grid md:grid-cols-2 gap-4 mt-4">

        <div className="border p-3 rounded hover:shadow-lg">
          <h3 className="font-bold">Student Review System</h3>
          <p>A system for collecting and analyzing student feedback.</p>
        </div>

        <div className="border p-3 rounded hover:shadow-lg">
          <h3 className="font-bold">AI Language Learning Tool</h3>
          <p>Python-based AI system for personalized learning.</p>
        </div>

      </div>
    </section>
  );
};

export default Projects;
