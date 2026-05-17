function addTask() {
  const input = document.getElementById("taskInput");
  const taskText = input.value.trim();

  if (taskText == "") {
    alert("Please enter a task!");
    return;
  }
  const li = document.createElement("li");
  li.innerText = taskText;

  const deletebtn = document.createElement("button");
  deletebtn.innerText = "Delete";

  deletebtn.onclick = function () {
    li.remove();
  };
  li.appendChild(deletebtn);

  document.getElementById("taskList").appendChild(li);

  input.value = "";
}
