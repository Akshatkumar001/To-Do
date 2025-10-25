const input = document.getElementById("taskInput")
const addBtn = document.getElementById("addBtn")
const taskList = document.getElementById("taskList")

addBtn.onclick = () => {
  const task = input.value.trim()
  if (task !== "") {
    const li = document.createElement("li")
    li.textContent = task
    const delBtn = document.createElement("button")
    delBtn.textContent = "X"
    li.appendChild(delBtn)
    li.onclick = () => li.classList.toggle("done")
    delBtn.onclick = e => {
      e.stopPropagation()
      li.remove()
    }
    taskList.appendChild(li)
    input.value = ""
  }
}
