function updateResume() {
    document.getElementById("rName").innerText =
        document.getElementById("name").value;

    document.getElementById("rEmail").innerText =
        document.getElementById("email").value;

    document.getElementById("rPhone").innerText =
        document.getElementById("phone").value;

    document.getElementById("rSummary").innerText =
        document.getElementById("summary").value;
}

function updateSkills() {
    let skillsList = document.getElementById("rSkills");
    skillsList.innerHTML = "";

    let checkboxes = document.querySelectorAll("input[type=checkbox]:checked");
    checkboxes.forEach(skill => {
        let li = document.createElement("li");
        li.innerText = skill.value;
        skillsList.appendChild(li);
    });
}

function addEducation() {
    let div = document.createElement("div");
    let input = document.createElement("input");

    input.placeholder = "Education Detail";
    input.oninput = updateEducation;

    div.appendChild(input);
    document.getElementById("educationFields").appendChild(div);
}

function updateEducation() {
    let list = document.getElementById("rEducation");
    list.innerHTML = "";

    let inputs = document.querySelectorAll("#educationFields input");
    inputs.forEach(input => {
        let li = document.createElement("li");
        li.innerText = input.value;
        list.appendChild(li);
    });
}

function addExperience() {
    let div = document.createElement("div");
    let input = document.createElement("input");

    input.placeholder = "Experience Detail";
    input.oninput = updateExperience;

    div.appendChild(input);
    document.getElementById("experienceFields").appendChild(div);
}

function updateExperience() {
    let list = document.getElementById("rExperience");
    list.innerHTML = "";

    let inputs = document.querySelectorAll("#experienceFields input");
    inputs.forEach(input => {
        let li = document.createElement("li");
        li.innerText = input.value;
        list.appendChild(li);
    });
}

function clearForm() {
    document.getElementById("resumeForm").reset();

    document.getElementById("rName").innerText = "";
    document.getElementById("rEmail").innerText = "";
    document.getElementById("rPhone").innerText = "";
    document.getElementById("rSummary").innerText = "";

    document.getElementById("rSkills").innerHTML = "";
    document.getElementById("rEducation").innerHTML = "";
    document.getElementById("rExperience").innerHTML = "";
}
