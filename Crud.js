document.addEventListener("DOMContentLoaded", () => {
    const login = document.getElementById("loginSection");
    const user = document.getElementById("loginForm");
    const form = document.getElementById("entrysection");
    const data = document.getElementById("Application");
    const out = document.getElementById("signout");
    const Name = document.getElementById("studentname");
    const contact = document.getElementById("contact");
    const email = document.getElementById("email");
    const college = document.getElementById("College");
    const Ai = document.getElementById("Technology");
    const GenderInputs = document.getElementsByName("gender");
    const List = document.getElementById("StudentList");
    const studentIndex = document.getElementById("studentIndex");

    function getLoggedUserKey() {
        return localStorage.getItem("InternDetail") || localStorage.getItem("Mentor") || localStorage.getItem("Applicant") || "";
    }

    function open() {
        const userKey = getLoggedUserKey();
        if (userKey) {
            login.style.display = "none";
            form.style.display = "block";
            enterdata();
        } else {
            login.style.display = "block";
            form.style.display = "none";
        }
    }

    user.addEventListener("submit", () => {
        const username = document.getElementById("username").value;
        const password = document.getElementById("password").value;
        if (username === "Devaprasath" && password === "1906") {
            localStorage.setItem("InternDetail", username);
        } else if (username === "Lenin" && password === "1234") {
            localStorage.setItem("Mentor", username);
        } else if (username === "Dinesh" && password === "5678") {
            localStorage.setItem("Applicant", username);
        } else {
            alert("Invalid username");
            return;
        }
        open();
    });

    out.addEventListener("click", () => {
        localStorage.removeItem("InternDetail");
        localStorage.removeItem("Mentor");
        localStorage.removeItem("Applicant");
        open();
    });

    function enterdata() {
        List.innerHTML = "";
        const key = getLoggedUserKey();
        const learner = JSON.parse(localStorage.getItem("Learner-" + key)) || [];

        learner.forEach((student, index) => {
            const row = document.createElement("tr");
            row.innerHTML = `
    <td>${student.name}</td>
    <td>${student.gender}</td>
    <td>${student.mail}</td>
    <td>${student.call}</td>
    <td>${student.institute}</td>
    <td>${student.technology}</td>
    <td>${student.appType || '-'}</td>
    <td>
        <button class="btn btn-warning btn-sm" onclick="editstudent(${index})">Edit</button>
        <button class="btn btn-danger btn-sm" onclick="deletestudent(${index})">Delete</button>
       <button class="btn btn-secondary btn-sm" onclick="previewCertificate(${index})">
    Generate
</button>

    </td>
`;

            List.appendChild(row);
        });

        // Initialize all popovers
        const popoverTriggerList = [].slice.call(document.querySelectorAll('[data-bs-toggle="popover"]'));
        popoverTriggerList.map(triggerEl => new bootstrap.Popover(triggerEl));
    }
    window.previewCertificate = function(index) {
    const key = getLoggedUserKey();
    const learner = JSON.parse(localStorage.getItem("Learner-" + key)) || [];
    const student = learner[index];

    const certificateHTML = `
        <!DOCTYPE html>
        <html>
        <head>
            <title>Certificate Preview</title>
            <style>
                body {
                    font-family: Arial, sans-serif;
                    display: flex;
                    justify-content: center;
                    align-items: center;
                    height: 100vh;
                    background-color: #f0f0f0;
                }
                .certificate {
                    width: 800px;
                    padding: 30px;
                    border: 5px double #555;
                    background: white;
                    text-align: center;
                }
                .certificate h1 {
                    color: #2c3e50;
                    font-size: 36px;
                    margin-bottom: 20px;
                }
                .certificate p {
                    font-size: 20px;
                    line-height: 1.6;
                }
                button {
                    color:green ;
                    border: 2px solid white;
                    width: 100px;
                    height: 60px;
                    text-align: center;}
            </style>
        </head>
        <body>
            <div class="certificate">
                <h1>Internship Certificate</h1>
                <p>This is to certify that <strong>${student.name}</strong>,&nbspB.tech Artifical Intelligence and Datascience</p>
                <p>from <strong>${student.institute}</strong></p>
                <p>has successfully completed the internship in <strong>${student.technology}</strong></p>
                <p>under the application type <strong>${student.appType || '-'}</strong>.</p>
                <br>
                <p><em>Gender:</em> ${student.gender} &nbsp;|&nbsp; <em>Email:</em> ${student.mail} &nbsp;|&nbsp; <em>Contact:</em> ${student.call}</p>
                 <button type="button"  id="printing" onclick="window.print()" ><h3>print</h3></button>
            </div>
           
        </body>
        </html>
    `;

    const newTab = window.open();
    newTab.document.write(certificateHTML);
    newTab.document.close();
};


    window.editstudent = function(index) {
        const key = getLoggedUserKey();
        const learner = JSON.parse(localStorage.getItem("Learner-" + key)) || [];
        const student = learner[index];

        Name.value = student.name;
        email.value = student.mail;
        contact.value = student.call;
        college.value = student.institute;
        Ai.value = student.technology;
        studentIndex.value = index;

        GenderInputs.forEach(g => g.checked = g.id === student.gender.toLowerCase());

        let existing = document.getElementById("appCreationField");
        if (!existing) {
            const container = document.createElement("div");
            container.id = "appCreationField";
            container.className = "container mb-3";
            container.innerHTML = `
                <label class="form-label">Application Type</label>
               <input type="text" id="appCreation" class="form-control">
            `;
            data.insertBefore(container, data.lastElementChild);
        }

        const appField = document.getElementById("appCreation");
        if (appField) appField.value = student.appType || "";
    };

    window.deletestudent = function(index) {
        const key = getLoggedUserKey();
        let learner = JSON.parse(localStorage.getItem("Learner-" + key)) || [];
        learner.splice(index, 1);
        localStorage.setItem("Learner-" + key, JSON.stringify(learner));
        enterdata();
    };

    data.addEventListener("submit", (e) => {
        e.preventDefault();
        const key = getLoggedUserKey();
        let learner = JSON.parse(localStorage.getItem("Learner-" + key)) || [];

        let gender = "";
        GenderInputs.forEach(input => { if (input.checked) gender = input.id === "male" ? "Male" : "Female" });

        const appField = document.getElementById("appCreation");
        const student = {
            name: Name.value,
            mail: email.value,
            call: contact.value,
            institute: college.value,
            technology: Ai.value,
            gender: gender,
            appType: appField ? appField.value : ""
        };

        if (studentIndex.value === "") {
            learner.push(student);
        } else {
            learner[studentIndex.value] = student;
            studentIndex.value = "";
        }

        localStorage.setItem("Learner-" + key, JSON.stringify(learner));
        const appDiv = document.getElementById("appCreationField");
        if (appDiv) appDiv.remove();
        data.reset();
        enterdata();
    });

    open();
});
