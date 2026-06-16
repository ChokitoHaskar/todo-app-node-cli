Just a simple Command-Line Interface program made using node and javascript about To-Do lists where ya can add, update, and delete tasks.

## 💾 FIRST-STEP: DATABASE INITIALIZATION

The first step is creating the database file. You can create a manual JSON file named 'database.json' or just running **_node task.js clear_** to automatically generating it.

## 🧩 COMMAND LIST

You can copy and paste these command list into the CLI.

- **_node task.js clear_** | Clear all tasks, can be used to create a Database.
- **_node task.js list_** | List all tasks
- **_node task.js add 'to-do'_** | Create a task. Replace the word _to-do_ inside apostrophe by the desired id of the task where the task must be inside apostrophe, especially if it's more than single word.
- **_node task.js done task-id_** | Mark a task by the ID as done / finished. Replace task-id by the desired id of the task.
- **_node task.js delete task-id_** | Delete a task by the ID. Replace task-id by the desired id of the task.

## 📝 VERSIONS HISTORY

### V.0.1

- Init project

### V.0.2

- Improve the logic of adding task
- Improve the logic of task deletion
- Add **CLEAR** command, used to init the database and reset the whole database
- Add an additional feedback when the search ID is not in the range of database

### V.0.3

- Add database checking automatically before all functions
- Improve the logic of updating data
- Improve the logic of task deletion
- Add main wrapper to encapsulates all function
