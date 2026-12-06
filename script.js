const motivationButton = document.querySelector("#motivationButton");
const motivationMessage = document.querySelector("#motivationMessage");

motivationButton.addEventListener("click", function () {
    motivationMessage.textContent = "Keep going! Every mistake is a chance to learn.";
});

const goalInput = document.getElementById("goalInput");

goalInput.addEventListener("input", function () {
    if (goalInput.value.length > 0) {
        goalInput.style.backgroundColor = "#ffe4f0";
    } else {
        goalInput.style.backgroundColor = "white";
    }
});

const addGoalButton = document.getElementById("addGoalButton");
const goalList = document.getElementById("goalList");

addGoalButton.addEventListener("click", function () {
    if (goalInput.value.trim() !=="") {
        const newGoal = document.createElement("li");

        newGoal.textContent = goalInput.value;
const removeButton = document.createElement("button");

removeButton.textContent = "remove";
removeButton.type = "button";

removeButton.addEventListener("click", function () {
    newGoal.remove();
});

newGoal.appendChild(removeButton);
        goalList.appendChild(newGoal);

        goalInput.value = "";
        goalInput.style.backgroundColor = "white";
    }
});

// GitHub Profile API

const githubStatus = document.querySelector("#githubStatus");
const githubData = document.querySelector("#githubData");

fetch("https://api.github.com/users/destineelb")
    .then(function(response) {
        if (!response.ok) {
            throw new Error("Unable to load GitHub profile");
        }

        return response.json();
    })
    .then(function(data) {
        githubStatus.textContent = "My GitHub information";

        githubData.innerHTML = `
            <p>Username: ${data.login}</p>
            <p>Public Repositories: ${data.public_repos}</p>
            <p>Followers: ${data.followers}</p>
            <p>Following: ${data.following}</p>
        `;
    })
    .catch(function(error) {
        githubStatus.textContent =
            "Unable to load my GitHub profile. Please try again later.";

        console.error(error);
    });