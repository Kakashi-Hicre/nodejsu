const form = document.querySelector("#userForm");

// CREATE USER
form.addEventListener("submit", async (e) => {
  e.preventDefault();

  const name = document.querySelector("#name").value;
  const age = document.querySelector("#age").value;
  const role = document.querySelector("#role").value;

  const res = await fetch("/api/users", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ name, age, role }),
  });

  await res.json();
  form.reset();
  fetchUsers();
});

// READ USERS
async function fetchUsers() {
  const res = await fetch("/api/users");
  const users = await res.json();

  const usersDiv = document.querySelector("#users");
  usersDiv.innerHTML = "";

  users.forEach(user => {
    const div = document.createElement("div");
    div.className = "user-card";
    div.innerHTML = `
      <p><strong>${user.name}</strong> (${user.age}) - ${user.role}</p>
      <button onclick="editUser('${user._id}', '${user.name}', '${user.age}', '${user.role}')">Edit</button>
      <button onclick="deleteUser('${user._id}')">Delete</button>
    `;
    usersDiv.appendChild(div);
  });
}

// UPDATE USER
async function editUser(id, name, age, role) {
  const newName = prompt("Enter new name", name);
  const newAge = prompt("Enter new age", age);
  const newRole = prompt("Enter new role", role);

  if (!newName || !newAge || !newRole) return;

  await fetch(`/api/users/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ name: newName, age: newAge, role: newRole }),
  });

  fetchUsers();
}

// DELETE USER
async function deleteUser(id) {
  await fetch(`/api/users/${id}`, { method: "DELETE" });
  fetchUsers();
}

// Load users when page opens
fetchUsers();
