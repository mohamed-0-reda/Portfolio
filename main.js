// 1. Projects Data
const myProjects = [
    { title: "E-Commerce System", tech: "HTML, CSS, JS" },
    { title: "Weather App", tech: "Fetch API, UI" },
    { title: "Task Manager", tech: "Local Storage, JS" }
];

const grid = document.getElementById('projectsGrid');

myProjects.forEach(proj => {
    grid.innerHTML += `
        <div class="card">
            <h3 style="color:#00d2ff">${proj.title}</h3>
            <p style="margin:10px 0; font-size:14px">${proj.tech}</p>
            <a href="#" style="color:#fff; text-decoration:none; font-size:12px; border-bottom:1px solid #00d2ff">View Project</a>
        </div>
    `;
});

// 2. Animate Skills on Scroll
const skillSection = document.getElementById('skills');
const htmlBar = document.querySelector('.progress-html');
const jsBar = document.querySelector('.progress-js');

const animateSkills = () => {
    const sectionPos = skillSection.getBoundingClientRect().top;
    const screenPos = window.innerHeight / 1.3;

    if (sectionPos < screenPos) {
        // 440 is the full circle. 440 - (440 * % / 100)
        htmlBar.style.strokeDashoffset = 440 - (440 * 95 / 100);
        jsBar.style.strokeDashoffset = 440 - (440 * 85 / 100);
    }
};

window.addEventListener('scroll', animateSkills);