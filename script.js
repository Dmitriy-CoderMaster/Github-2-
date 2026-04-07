function addTask() {
  let input = document.getElementById("task");
  let li = document.createElement("li");
  li.innerText = input.value;

  li.onclick = () => li.remove();

  document.getElementById("list").appendChild(li);
  input.value = "";
}