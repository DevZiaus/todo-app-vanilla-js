// Load Data from loacl storage
const todos = JSON.parse(localStorage.getItem('todos')) || [];

// Save data on local storage
function saveData() {
    localStorage.setItem('todos', JSON.stringify(todos));
}

// Make todo item completed
function toggleComplete(idx) {
    todos[idx].isCompleted = !todos[idx].isCompleted;
    // Save data on local storage
    saveData();
    // render the todo items from the array
    insertToHtml();
}

// Delete todo item
function deleteItem(idx) {
    // Delete the item from array
    todos.splice(idx, 1);

    // Save data on local storage
    saveData();
    // render the todo items from the array
    insertToHtml();
}

// Update todo item
function updateItem(idx) {}

// Create the todo html element from tha todos array
function createLiElement(item, idx) {
    // Create the li item
    const listElement = document.createElement('li');
    listElement.classList.add('item');

    // Create the checkbox
    const checkBox = document.createElement('input');
    checkBox.setAttribute('type', 'checkbox');

    // Attaching cheked event on the checkbox
    checkBox.addEventListener('change', () => {
        toggleComplete(idx);
    });

    // Create the label element
    labelElement = document.createElement('label');
    labelElement.textContent = item.todoTitle;

    // create the update button
    const updateButton = document.createElement('button');
    updateButton.classList.add('update');
    updateButton.innerText = 'Update';

    // Create the delete button element
    const deleteButton = document.createElement('button');
    deleteButton.classList.add('delete');
    deleteButton.innerText = 'Delete';

    // Attaching the on click event on the button
    deleteButton.addEventListener('click', () => {
        deleteItem(idx);
    });

    if (item.isCompleted === false) {
        // If not completed append only checkbox and label
        listElement.append(checkBox, labelElement, updateButton);
    } else {
        // If completed append the delete button also
        listElement.append(checkBox, labelElement, deleteButton);
    }

    // Return the list item
    return listElement;
}

// Rendering the todo elements on the HTML
function insertToHtml() {
    const incompleteList = document.getElementById('incomplete-items');
    const completeList = document.getElementById('complete-items');

    // Clear the current HTML so we don't get duplicates when we re-render
    incompleteList.innerHTML = '';
    completeList.innerHTML = '';

    // Loop through the todos array
    todos.forEach((el, idx) => {
        // for each el create a element
        const generatedHtmlElement = createLiElement(el, idx);

        if (el.isCompleted === false) {
            //if not completed append to the incompleted list
            incompleteList.appendChild(generatedHtmlElement);
        } else {
            //if completed append to the completed list
            completeList.appendChild(generatedHtmlElement);
        }
    });
}

// adding the todo title from the input in to the array as an object.
function addItemTodos(todoTitle) {
    //Create todo item with the todoTitle for the todos array
    const newItem = {
        todoTitle,
        isCompleted: false,
    };

    // Push new item to the todos array
    todos.push(newItem);
    // Save data on local storage
    saveData();
    // render the todo items from the array
    insertToHtml();
}

// Get the todo title from the input field
function getTodoFromInput() {
    const form = document.querySelector('.new-task-container');

    form.addEventListener('submit', (e) => {
        e.preventDefault();

        const inputElement = document.getElementById('new-task');

        // Trim the value
        const todoTitle = inputElement.value.trim();

        if (todoTitle === '') {
            // If input is empty returns nothing
            return;
        } else {
            addItemTodos(todoTitle);
            console.log(todos);
            inputElement.value = '';
        }
    });
}

// initialy render the todo items from the array
insertToHtml();

// Invoke the the getTodoFromInput
getTodoFromInput();
