const fs = require("fs").promises;

// Check if Database file exists
async function checkDB() {
  try {
    await fs.access("./database.json");
  } catch (err) {
    // Create one if doesn't exist
    console.log("No database found...");
    console.log("...creating one...");
    await fs.writeFile("./database.json", `[]`, "utf8");

    console.log("Database succesfully created!!");
  }
}

// Clear Database
async function resetDB() {
  try {
    await fs.writeFile("./database.json", `[]`, "utf8");
  } catch (err) {
    console.error(err);
  }
}

// CREATE
async function addData(taskDescription) {
  try {
    // Read & parse JSON
    let rawData = await fs.readFile("./database.json", "utf8");
    const localParsedData = JSON.parse(rawData);
    // Calculating the Id assignment
    const index =
      localParsedData.length < 1 ? 1 : localParsedData.at(-1)["taskId"] + 1;
    // Add task to the array
    localParsedData.push({
      taskId: index,
      status: "In-progress",
      taskDesc: taskDescription,
    });

    // Re-convert and modified to raw JSON
    rawData = JSON.stringify(localParsedData);
    await fs.writeFile("./database.json", rawData, "utf8");

    console.log("Task added successfully");
  } catch (err) {
    console.error("Error adding data: ", err);
  }
}

// READ
async function readData() {
  try {
    const rawData = await fs.readFile("./database.json", "utf8");
    const localParsedData = JSON.parse(rawData);
    localParsedData.forEach((task) => {
      console.log(`${task.taskId} • ${task.taskDesc} [ ${task.status} ]`);
    });
  } catch (err) {
    console.error("Error reading file: ", err);
  }
}

// UPDATE
async function updateData(searchedId) {
  try {
    let rawData = await fs.readFile("./database.json", "utf8");
    const localParsedData = JSON.parse(rawData);
    // Doing a check if searchedId is wrong
    if (
      localParsedData.findIndex(
        (localParsedData) => localParsedData.taskId == searchedId,
      ) == -1 // -1 means that the searched index does not exist
    ) {
      return console.log("The ID is not exists");
    }
    // Search the ID inside database
    localParsedData.forEach((task) => {
      if (task.taskId == searchedId) {
        task.status = "Finished"; // Change the status to finished
      }
    });
    rawData = JSON.stringify(localParsedData);
    await fs.writeFile("./database.json", rawData, "utf8");

    console.log("Task status successfully updated");
  } catch (err) {
    console.error(err);
  }
}

// DELETE
async function deleteData(searchedId) {
  try {
    let rawData = await fs.readFile("./database.json", "utf8");
    const localParsedData = JSON.parse(rawData);
    // Search the index of the searched data and stores it
    const indexData = localParsedData.findIndex(
      (localParsedData) => localParsedData.taskId == searchedId,
    );
    if (
      indexData == -1 // -1 means that the searched index does not exist
    ) {
      return console.log("The ID is not exists");
    }
    // Remove the value by the index
    localParsedData.splice(indexData, 1);

    rawData = JSON.stringify(localParsedData);
    await fs.writeFile("./database.json", rawData, "utf8");

    console.log("Task deleted succcessfully");
  } catch (err) {
    console.error(err);
  }
}

// Main wrapper of function
async function main() {
  // Checking Database, creating one if doesn't exist
  await checkDB();

  // Command list
  switch (process.argv[2]) {
    case "clear": // Initialized DB, can be used to reset or cleared the database
      resetDB();
      break;
    case "add": // Add tasks
      addData(process.argv[3]);
      break;
    case "list": // List entire tasks
      readData();
      break;
    case "done": // Mark a task as done
      updateData(process.argv[3]);
      break;
    case "delete": // Delete a task
      deleteData(process.argv[3]);
      break;
  }
}

main();
