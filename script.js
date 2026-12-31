let jobs = JSON.parse(localStorage.getItem("careerx_jobs")) || [
    {
        id: 1,
        title: "Frontend Developer",
        company: "Tech Company",
        location: "Remote",
        salary: "$800 - $1200",
        type: "Full Time"
    },
    {
        id: 2,
        title: "Graphic Designer",
        company: "Creative Studio",
        location: "Cairo",
        salary: "$500 - $900",
        type: "Part Time"
    },
    {
        id: 3,
        title: "Digital Marketer",
        company: "Marketing Agency",
        location: "Alexandria",
        salary: "$600 - $1000",
        type: "Full Time"
    }
];

function saveJobs() {
    localStorage.setItem("careerx_jobs", JSON.stringify(jobs));
}

function displayJobs(data = jobs) {

    const container = document.getElementById("jobsContainer");

    container.innerHTML = "";

    data.forEach(job => {

        container.innerHTML += `
        <div class="job-card">

            <h2>${escapeHTML(job.title)}</h2>

            <p>🏢 ${escapeHTML(job.company)}</p>
            <p>📍 ${escapeHTML(job.location)}</p>
            <p>💰 ${escapeHTML(job.salary)}</p>
            <p>⏱ ${escapeHTML(job.type)}</p>

            <button onclick="applyJob(${job.id})">
                قدم الآن
            </button>

        </div>
        `;

    });

    document.getElementById("jobCount").innerText = jobs.length;
}

function escapeHTML(value) {
    return String(value ?? "").replace(/[&<>"']/g, char => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#039;"
    })[char]);
}

function searchJobs() {

    const value = document.getElementById("searchInput")
    .value.toLowerCase();

    const filtered = jobs.filter(job =>
        job.title.toLowerCase().includes(value) ||
        job.company.toLowerCase().includes(value) ||
        job.location.toLowerCase().includes(value)
    );

    displayJobs(filtered);
}

function applyJob(id) {

    const job = jobs.find(j => j.id === id);

    if (!job) return;

    const name = prompt("اكتب اسمك:");
    if (!name || !name.trim()) return;

    const email = prompt("اكتب بريدك الإلكتروني:");
    if (!email || !email.includes("@")) {
        alert("البريد الإلكتروني غير صحيح");
        return;
    }

    const applications = JSON.parse(
        localStorage.getItem("careerx_applications") || "[]"
    );

    applications.push({
        id: Date.now(),
        job: job.title,
        name: name.trim(),
        email: email.trim(),
        date: new Date().toLocaleDateString("ar-EG")
    });

    localStorage.setItem(
        "careerx_applications",
        JSON.stringify(applications)
    );

    alert("تم تسجيل طلب التقديم بنجاح!");
}

displayJobs();