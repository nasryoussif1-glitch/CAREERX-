const ADMIN_USER = "admin";
const ADMIN_PASS = "CareerX@2026";

function login() {

    const user = document.getElementById("username").value;
    const pass = document.getElementById("password").value;

    if (user === ADMIN_USER && pass === ADMIN_PASS) {

        sessionStorage.setItem("careerx_admin", "true");
        openDashboard();

    } else {

        document.getElementById("error").innerText =
        "بيانات الدخول غير صحيحة!";

    }
}

function openDashboard() {

    if (sessionStorage.getItem("careerx_admin") !== "true") return;

    document.getElementById("login").style.display = "none";
    document.getElementById("dashboard").style.display = "flex";

    updateDashboard();
}

function logout() {

    sessionStorage.removeItem("careerx_admin");
    location.reload();

}

function showSection(id) {

    document.querySelectorAll(".panel").forEach(section => {
        section.style.display = "none";
    });

    document.getElementById(id).style.display = "block";

    updateDashboard();
}

function getJobs() {
    return JSON.parse(localStorage.getItem("careerx_jobs") || "[]");
}

function addJob() {

    const title = document.getElementById("title").value.trim();
    const company = document.getElementById("company").value.trim();
    const location = document.getElementById("location").value.trim();
    const salary = document.getElementById("salary").value.trim();
    const type = document.getElementById("type").value.trim();

    if (!title || !company || !location || !salary || !type) {
        alert("من فضلك املأ جميع البيانات");
        return;
    }

    const jobs = getJobs();

    jobs.push({
        id: Date.now(),
        title,
        company,
        location,
        salary,
        type
    });

    localStorage.setItem("careerx_jobs", JSON.stringify(jobs));

    alert("تم نشر الوظيفة بنجاح!");

    document.querySelectorAll("#add input").forEach(input => {
        input.value = "";
    });

    updateDashboard();
}

function deleteJob(id) {

    if (!confirm("هل تريد حذف هذه الوظيفة؟")) return;

    const jobs = getJobs().filter(job => job.id !== id);

    localStorage.setItem("careerx_jobs", JSON.stringify(jobs));

    updateDashboard();

}

function editJob(id) {

    const jobs = getJobs();
    const job = jobs.find(j => j.id === id);

    if (!job) return;

    const title = prompt("اسم الوظيفة:", job.title);
    if (title === null || !title.trim()) return;

    const company = prompt("الشركة:", job.company);
    if (company === null || !company.trim()) return;

    const location = prompt("الموقع:", job.location);
    if (location === null || !location.trim()) return;

    const salary = prompt("الراتب:", job.salary);
    if (salary === null || !salary.trim()) return;

    const type = prompt("نوع العمل:", job.type);
    if (type === null || !type.trim()) return;

    Object.assign(job, {
        title: title.trim(),
        company: company.trim(),
        location: location.trim(),
        salary: salary.trim(),
        type: type.trim()
    });

    localStorage.setItem("careerx_jobs", JSON.stringify(jobs));

    updateDashboard();

}

function updateDashboard() {

    const jobs = getJobs();

    const applications = JSON.parse(
        localStorage.getItem("careerx_applications") || "[]"
    );

    document.getElementById("totalJobs").innerText = jobs.length;

    document.getElementById("totalApplications").innerText =
    applications.length;

    document.getElementById("jobList").innerHTML = jobs.map(job => `
        <div>
            <h3>${escapeHTML(job.title)}</h3>
            <p>${escapeHTML(job.company)}</p>

            <button onclick="editJob(${job.id})">تعديل</button>

            <button onclick="deleteJob(${job.id})">حذف</button>
        </div>
    `).join("");

    document.getElementById("applicationList").innerHTML =
    applications.map(app => `
        <div>
            <h3>${escapeHTML(app.name)}</h3>
            <p>الوظيفة: ${escapeHTML(app.job)}</p>
            <p>البريد: ${escapeHTML(app.email)}</p>
            <p>التاريخ: ${escapeHTML(app.date)}</p>
        </div>
    `).join("") || "<p>لا توجد طلبات تقديم حتى الآن.</p>";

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

if (sessionStorage.getItem("careerx_admin") === "true") {
    openDashboard();
}