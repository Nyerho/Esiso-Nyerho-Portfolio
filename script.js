document.addEventListener("DOMContentLoaded", () => {
  const projectList = document.getElementById("project-list");
  const projectForm = document.getElementById("project-form");

  function loadProjects() {
    const projects = JSON.parse(localStorage.getItem("projects")) || [];
    projectList.innerHTML = "";
    projects.forEach((p, index) => {
      const card = document.createElement("div");
      card.className = "project-card";
      card.innerHTML = `
        <h4>${p.title}</h4>
        <p>${p.desc || ""}</p>
        <p><strong>Tags:</strong> ${p.tags || "None"}</p>
        <a href="${p.link}" target="_blank">View Project</a>
        <br/><button onclick="deleteProject(${index})">Delete</button>
      `;
      projectList.appendChild(card);
    });
  }

  projectForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const title = document.getElementById("project-title").value;
    const link = document.getElementById("project-link").value;
    const tags = document.getElementById("project-tags").value;
    const desc = document.getElementById("project-desc").value;

    const projects = JSON.parse(localStorage.getItem("projects")) || [];
    projects.push({ title, link, tags, desc });
    localStorage.setItem("projects", JSON.stringify(projects));
    projectForm.reset();
    loadProjects();
  });

  window.deleteProject = function(index) {
    const projects = JSON.parse(localStorage.getItem("projects")) || [];
    projects.splice(index, 1);
    localStorage.setItem("projects", JSON.stringify(projects));
    loadProjects();
  };

  loadProjects();
});
