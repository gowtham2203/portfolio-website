
// ===============================
// MY PROFESSIONAL SKILLS
// ===============================

const skills = [
    {
        name: "HTML",
        category: "Web Development",
        level: "Learning"
    },
    {
        name: "CSS",
        category: "Web Development",
        level: "Learning"
    },
    {
        name: "JavaScript",
        category: "Programming",
        level: "Learning"
    },
    {
        name: "Flutter",
        category: "App Development",
        level: "Learning"
    },
    {
        name: "Dart",
        category: "Programming",
        level: "Learning"
    },
    {
        name: "Git & GitHub",
        category: "Tools",
        level: "Learning"
    },
    {
        name: "React",
        category: "Web Development",
        level: "Learning"
    },
    {
        name: "UI Design",
        category: "Design",
        level: "Learning"
    }
];


// Display Skills

const skillsContainer = document.getElementById("skills-container");

if (skillsContainer) {

    skillsContainer.innerHTML = "";

    skills.forEach(skill => {

        const card = document.createElement("div");

        card.className = "skill-card";

        card.innerHTML = `
            <h3>${skill.name}</h3>
            <p>${skill.category}</p>
            <span>${skill.level}</span>
        `;

        skillsContainer.appendChild(card);

    });

}


// ===============================
// MY CERTIFICATES
// ===============================

const certificates = [
    {
        name: "Certificate 1",
        file: "certificates/certificate1.pdf"
    },
    {
        name: "Certificate 2",
        file: "certificates/certificate2.pdf"
    },
    {
        name: "Certificate 3",
        file: "certificates/certificate3.pdf"
    }
];


// Display Certificates

const certificateContainer =
    document.getElementById("certificates-container");

if (certificateContainer) {

    certificateContainer.innerHTML = "";

    certificates.forEach(certificate => {

        const card = document.createElement("div");

        card.className = "certificate-card";

        card.innerHTML = `
            <h3>${certificate.name}</h3>

            <a href="${certificate.file}" target="_blank">
                View Certificate →
            </a>
        `;

        certificateContainer.appendChild(card);

    });

}
