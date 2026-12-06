const motivationButton = document.getElementById("motivationButton");
const motivationMessage = document.getElementById("motivationMessage");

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