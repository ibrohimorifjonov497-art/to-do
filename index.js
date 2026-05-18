function addTask() {
  const input = document.getElementById("taskInput");
  const taskText = input.value.trim();

  if (taskText === "") {
    alert("Vazifa kiriting!");
    return;
  }

  const li = document.createElement("li");

  li.innerHTML = `
    ${taskText}
    <button class="delete-btn">X</button>
  `;

  li.querySelector(".delete-btn").addEventListener("click", () => {
    li.remove();
  });

  document.getElementById("taskList").appendChild(li);

  input.value = "";
}