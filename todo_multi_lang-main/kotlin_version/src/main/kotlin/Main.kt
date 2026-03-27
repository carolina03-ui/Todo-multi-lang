import kotlinx.browser.document
import org.w3c.dom.*
import org.w3c.dom.events.Event

data class Task(val id: Int, val description: String, var completed: Boolean = false)

fun main() {
    document.addEventListener("DOMContentLoaded", {
        TodoApp()
    })
}

class TodoApp {
    private val tasks = mutableListOf<Task>()
    private var nextId = 1

    private val form = document.getElementById("todo-form") as HTMLFormElement
    private val input = document.getElementById("task-input") as HTMLInputElement
    private val list = document.getElementById("task-list") as HTMLUListElement
    private val counter = document.getElementById("pending-counter") as HTMLElement

    init {
        form.addEventListener("submit", ::addTask)
    }

    private fun addTask(e: Event) {
        e.preventDefault()
        val description = input.value.trim()
        if (description.isEmpty()) return

        val newTask = Task(nextId++, description)
        tasks.add(newTask)
        input.value = ""
        render()
    }

    private fun toggleTask(id: Int) {
        val task = tasks.find { it.id == id }
        if (task != null) {
            task.completed = !task.completed
            render()
        }
    }

    private fun removeTask(id: Int) {
        tasks.removeAll { it.id == id }
        render()
    }

    private fun render() {
        list.innerHTML = ""
        var pendingCount = 0

        for (task in tasks) {
            if (!task.completed) pendingCount++

            val li = document.createElement("li") as HTMLLIElement
            if (task.completed) {
                li.classList.add("completed")
            }

            val span = document.createElement("span") as HTMLSpanElement
            span.className = "task-text"
            span.textContent = task.description
            span.addEventListener("click", { toggleTask(task.id) })

            val deleteBtn = document.createElement("button") as HTMLButtonElement
            deleteBtn.className = "delete-btn"
            deleteBtn.textContent = "Remover"
            deleteBtn.addEventListener("click", { e ->
                e.stopPropagation()
                removeTask(task.id)
            })

            li.appendChild(span)
            li.appendChild(deleteBtn)
            list.appendChild(li)
        }

        counter.textContent = pendingCount.toString()
    }
}
