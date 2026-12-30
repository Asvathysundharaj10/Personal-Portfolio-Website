
import { useEffect, useState } from "react";

function Projects() {

  const [projects, setProjects] = useState([]);

  useEffect(() => {
    fetch("http://localhost:5000/projects")
      .then((res) => res.json())
      .then((data) => setProjects(data))
      .catch((error) => console.log(error));
  }, []);

  return (
    <div>
      <h1>My Projects</h1>

      {projects.map((project) => (
        <div key={project._id}>

          <h2>{project.title}</h2>

          <p>{project.description}</p>

          <p>Technology: {project.technology}</p>

          <hr />

        </div>
      ))}
    </div>
  );
}

export default Projects;
