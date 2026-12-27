
// Get HTML Elements
const addBtn = document.getElementById("addBtn");
const userForm = document.getElementById("userForm");
const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const userTable = document.getElementById("userTable");
const emptyMessage = document.getElementById("emptyMessage");
const cancelBtn = document.getElementById("cancelBtn");
const formTitle = document.getElementById("formTitle");

// Application State
let users = JSON.parse(
    localStorage.getItem("users")
) || [];

let editId = null;

// Save data
function saveData() {
    localStorage.setItem("users", JSON.stringify(users));
}

// Show Form
addBtn.addEventListener("click", function() {
    userForm.hidden = false;
    formTitle.textContent = "Add User";
    nameInput.focus();
});

// Hide Form
cancelBtn.addEventListener("click", function() {
    closeForm();
});

function closeForm() {
    userForm.reset();
    userForm.hidden = true;
    editId = null;
    formTitle.textContent = "Add User";
}

// CREATE and UPDATE
userForm.addEventListener("submit", function(e) {
    e.preventDefault();

    const name = nameInput.value.trim();
    const email = emailInput.value.trim();

    if (!name || !email) return;

    if (editId !== null) {

        const user = users.find(user => user.id === editId);

        if (user) {
            user.name = name;
            user.email = email;
        }

    } else {

        const newUser = {
            id: Date.now().toString() +
                Math.random().toString(36).slice(2),
            name: name,
            email: email
        };

        users.push(newUser);
    }

    saveData();
    displayUsers();
    closeForm();
});

// READ - Display Records
function displayUsers() {

    userTable.innerHTML = "";

    users.forEach(user => {

        const row = document.createElement("tr");

        const nameCell = document.createElement("td");
        nameCell.textContent = user.name;

        const emailCell = document.createElement("td");
        emailCell.textContent = user.email;

        const actionCell = document.createElement("td");

        const editButton = document.createElement("button");
        editButton.textContent = "Edit";
        editButton.className = "edit-btn";
        editButton.dataset.action = "edit";

        const deleteButton = document.createElement("button");
        deleteButton.textContent = "Delete";
        deleteButton.className = "delete-btn";
        deleteButton.dataset.action = "delete";

        row.dataset.id = user.id;

        actionCell.append(editButton, deleteButton);

        row.append(nameCell, emailCell, actionCell);

        userTable.appendChild(row);
    });

    emptyMessage.style.display =
        users.length === 0 ? "block" : "none";
}

// EVENT DELEGATION
userTable.addEventListener("click", function(e) {

    const button = e.target.closest("button[data-action]");

    if (!button) return;

    const row = button.closest("tr");
    const id = row.dataset.id;

    // UPDATE - Edit
    if (button.dataset.action === "edit") {

        const user = users.find(user => user.id === id);

        if (user) {
            nameInput.value = user.name;
            emailInput.value = user.email;

            editId = user.id;

            formTitle.textContent = "Edit User";
            userForm.hidden = false;
            nameInput.focus();
        }
    }

    // DELETE
    if (button.dataset.action === "delete") {

        users = users.filter(user => user.id !== id);

        if (editId === id) {
            closeForm();
        }

        saveData();
        displayUsers();
    }
});

// INITIALIZE
displayUsers();
