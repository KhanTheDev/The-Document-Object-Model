// Wait for DOM to load
document.addEventListener('DOMContentLoaded', function() {
    
    // Cache elements using different selectors
    const form = document.getElementById('userForm');
    const userInfoDiv = document.getElementById('userInfo');
    const colorBtn = document.getElementById('colorBtn');
    const addItemBtn = document.getElementById('addItemBtn');
    const itemList = document.getElementById('itemList');
    
    // Use querySelector to get elements
    const nameInput = document.querySelector('#name');
    const emailInput = document.querySelector('#email');
    const ageInput = document.querySelector('#age');
    
    // Form submission handler
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Get form data
        const name = nameInput.value;
        const email = emailInput.value;
        const age = ageInput.value;
        
        // DOM event-based validation
        if (!name || !email) {
            alert('Please fill in all required fields');
            return;
        }
        
        // Additional validation
        if (name.length < 2) {
            alert('Name must be at least 2 characters long');
            return;
        }
        
        if (age && (age < 1 || age > 120)) {
            alert('Age must be between 1 and 120');
            return;
        }
        
        // Display user info
        displayUserInfo(name, email, age);
        
        // Reset form
        form.reset();
    });
    
    // Function to display user information
    function displayUserInfo(name, email, age) {
        const infoHTML = `
            <h3>User Information:</h3>
            <p><strong>Name:</strong> ${name}</p>
            <p><strong>Email:</strong> ${email}</p>
            <p><strong>Age:</strong> ${age || 'Not specified'}</p>
        `;
        userInfoDiv.innerHTML = infoHTML;
    }
    
    // Background color change button
    colorBtn.addEventListener('click', function() {
        const colors = ['#f4f4f4', '#e8f5e8', '#fff0f0', '#f0f0ff', '#fff8e1'];
        const randomColor = colors[Math.floor(Math.random() * colors.length)];
        document.body.style.backgroundColor = randomColor;
    });
    
    // Add item button
    addItemBtn.addEventListener('click', function() {
        const newItem = document.createElement('li');
        newItem.textContent = 'New item ' + (itemList.children.length + 1);
        itemList.appendChild(newItem);
    });
    
    // Add click event to list items
    itemList.addEventListener('click', function(e) {
        if (e.target.tagName === 'LI') {
            e.target.style.backgroundColor = '#d4edda';
            setTimeout(() => {
                e.target.style.backgroundColor = '';
            }, 1000);
        }
    });
    
    // Add new functionality: counter display
    const counterSection = document.createElement('section');
    counterSection.className = 'counter-section';
    counterSection.innerHTML = `
        <h2>Counter Section</h2>
        <p>Current count: <span id="counter">0</span></p>
        <button id="incrementBtn">Increment</button>
        <button id="decrementBtn">Decrement</button>
    `;
    
    // Insert counter section after interactive section
    const interactiveSection = document.querySelector('.interactive-section');
    interactiveSection.parentNode.insertBefore(counterSection, interactiveSection.nextSibling);
    
    // Counter functionality
    let count = 0;
    const counterSpan = document.getElementById('counter');
    const incrementBtn = document.getElementById('incrementBtn');
    const decrementBtn = document.getElementById('decrementBtn');
    
    incrementBtn.addEventListener('click', function() {
        count++;
        counterSpan.textContent = count;
        counterSpan.style.color = count > 0 ? 'green' : 'black';
    });
    
    decrementBtn.addEventListener('click', function() {
        count--;
        counterSpan.textContent = count;
        counterSpan.style.color = count < 0 ? 'red' : 'black';
    });
    
    // Add window resize event (BOM)
    window.addEventListener('resize', function() {
        const width = window.innerWidth;
        const height = window.innerHeight;
        document.title = `DOM App - ${width}x${height}`;
    });
    
    // Add window scroll event (BOM)
    window.addEventListener('scroll', function() {
        const scrollTop = window.pageYOffset;
        if (scrollTop > 100) {
            document.body.classList.add('scrolled');
        } else {
            document.body.classList.remove('scrolled');
        }
    });
    
    // Add new functionality: task manager with iteration
    const taskSection = document.createElement('section');
    taskSection.className = 'task-section';
    taskSection.innerHTML = `
        <h2>Task Manager</h2>
        <div class="task-input">
            <input type="text" id="taskInput" placeholder="Enter a new task">
            <button id="addTaskBtn">Add Task</button>
        </div>
        <ul id="taskList">
            <li class="task-item">
                <span class="task-text">Sample task 1</span>
                <button class="delete-btn">Delete</button>
            </li>
            <li class="task-item">
                <span class="task-text">Sample task 2</span>
                <button class="delete-btn">Delete</button>
            </li>
        </ul>
        <div class="task-stats">
            <p>Total tasks: <span id="taskCount">2</span></p>
            <button id="clearAllBtn">Clear All</button>
        </div>
    `;
    
    // Insert task section after counter section
    const counterSection = document.querySelector('.counter-section');
    counterSection.parentNode.insertBefore(taskSection, counterSection.nextSibling);
    
    // Task management functionality
    const taskInput = document.getElementById('taskInput');
    const addTaskBtn = document.getElementById('addTaskBtn');
    const taskList = document.getElementById('taskList');
    const taskCount = document.getElementById('taskCount');
    const clearAllBtn = document.getElementById('clearAllBtn');
    
    // Add new task
    addTaskBtn.addEventListener('click', function() {
        const taskText = taskInput.value.trim();
        if (taskText) {
            addNewTask(taskText);
            taskInput.value = '';
            updateTaskCount();
        }
    });
    
    // Enter key support for task input
    taskInput.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            addTaskBtn.click();
        }
    });
    
    // Function to add new task using createElement and appendChild
    function addNewTask(text) {
        const taskItem = document.createElement('li');
        taskItem.className = 'task-item';
        
        const taskSpan = document.createElement('span');
        taskSpan.className = 'task-text';
        taskSpan.textContent = text;
        
        const deleteBtn = document.createElement('button');
        deleteBtn.className = 'delete-btn';
        deleteBtn.textContent = 'Delete';
        
        // Add click event to delete button
        deleteBtn.addEventListener('click', function() {
            // Use parent-child relationship to remove task
            const parentLi = this.parentNode;
            parentLi.parentNode.removeChild(parentLi);
            updateTaskCount();
        });
        
        taskItem.appendChild(taskSpan);
        taskItem.appendChild(deleteBtn);
        taskList.appendChild(taskItem);
    }
    
    // Update task count by iterating over task list
    function updateTaskCount() {
        const taskItems = taskList.querySelectorAll('.task-item');
        taskCount.textContent = taskItems.length;
        
        // Iterate over all tasks to update their appearance
        taskItems.forEach((item, index) => {
            // Use parent-child-sibling navigation
            const taskText = item.querySelector('.task-text');
            const deleteBtn = item.querySelector('.delete-btn');
            
            // Add alternating background colors
            if (index % 2 === 0) {
                item.style.backgroundColor = '#f8f9fa';
            } else {
                item.style.backgroundColor = '#e9ecef';
            }
            
            // Add task number using sibling navigation
            if (taskText) {
                taskText.setAttribute('data-task-number', index + 1);
            }
        });
    }
    
    // Clear all tasks
    clearAllBtn.addEventListener('click', function() {
        // Use iteration to clear all tasks
        const taskItems = taskList.querySelectorAll('.task-item');
        taskItems.forEach(item => {
            item.remove();
        });
        updateTaskCount();
    });
    
    // Add click events to existing sample tasks
    const existingDeleteBtns = taskList.querySelectorAll('.delete-btn');
    existingDeleteBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            const parentLi = this.parentNode;
            parentLi.parentNode.removeChild(parentLi);
            updateTaskCount();
        });
    });
    
    // Initialize task count
    updateTaskCount();
    
    // Add new functionality: DOM navigation demo
    const navSection = document.createElement('section');
    navSection.className = 'nav-section';
    navSection.innerHTML = `
        <h2>DOM Navigation Demo</h2>
        <div class="nav-demo">
            <p>Click on any element below to see its DOM relationships:</p>
            <div id="navContainer">
                <span id="navSpan">This is a span element</span>
                <p id="navParagraph">This is a paragraph</p>
                <button id="navButton">This is a button</button>
            </div>
            <div id="navInfo"></div>
        </div>
    `;
    
    // Insert navigation section after task section
    taskSection.parentNode.insertBefore(navSection, taskSection.nextSibling);
    
    // DOM navigation functionality
    const navContainer = document.getElementById('navContainer');
    const navInfo = document.getElementById('navInfo');
    
    // Add click events to demonstrate parent-child-sibling relationships
    navContainer.addEventListener('click', function(e) {
        const element = e.target;
        const info = `
            <h4>Element: ${element.tagName.toLowerCase()}</h4>
            <p><strong>Parent:</strong> ${element.parentNode.tagName.toLowerCase()}</p>
            <p><strong>First Child:</strong> ${element.firstElementChild ? element.firstElementChild.tagName.toLowerCase() : 'None'}</p>
            <p><strong>Next Sibling:</strong> ${element.nextElementSibling ? element.nextElementSibling.tagName.toLowerCase() : 'None'}</p>
            <p><strong>Previous Sibling:</strong> ${element.previousElementSibling ? element.previousElementSibling.tagName.toLowerCase() : 'None'}</p>
        `;
        navInfo.innerHTML = info;
    });
    
    // Add final functionality: DocumentFragment templating demo
    const templateSection = document.createElement('section');
    templateSection.className = 'template-section';
    templateSection.innerHTML = `
        <h2>DocumentFragment Templating Demo</h2>
        <div class="template-controls">
            <button id="addTemplateBtn">Add Template Item</button>
            <button id="clearTemplateBtn">Clear All</button>
        </div>
        <div id="templateContainer"></div>
        <div class="template-info">
            <p>This section demonstrates DocumentFragment for efficient DOM manipulation</p>
        </div>
    `;
    
    // Insert template section after navigation section
    navSection.parentNode.insertBefore(templateSection, navSection.nextSibling);
    
    // DocumentFragment functionality
    const addTemplateBtn = document.getElementById('addTemplateBtn');
    const clearTemplateBtn = document.getElementById('clearTemplateBtn');
    const templateContainer = document.getElementById('templateContainer');
    
    // Template data for demonstration
    const templateData = [
        { title: 'Template Item 1', description: 'This is created using DocumentFragment', color: '#007bff' },
        { title: 'Template Item 2', description: 'Efficient DOM manipulation technique', color: '#28a745' },
        { title: 'Template Item 3', description: 'Better performance than direct DOM manipulation', color: '#ffc107' }
    ];
    
    let currentTemplateIndex = 0;
    
    // Function to create template items using DocumentFragment
    function createTemplateItems() {
        // Create DocumentFragment for efficient DOM manipulation
        const fragment = document.createDocumentFragment();
        
        // Add multiple items to the fragment
        for (let i = 0; i < 3; i++) {
            const item = createTemplateItem(templateData[currentTemplateIndex % templateData.length]);
            fragment.appendChild(item);
            currentTemplateIndex++;
        }
        
        // Append all items at once (more efficient than individual appends)
        templateContainer.appendChild(fragment);
    }
    
    // Function to create individual template item
    function createTemplateItem(data) {
        const itemDiv = document.createElement('div');
        itemDiv.className = 'template-item';
        itemDiv.style.borderLeftColor = data.color;
        
        const title = document.createElement('h4');
        title.textContent = data.title;
        
        const description = document.createElement('p');
        description.textContent = data.description;
        
        const removeBtn = document.createElement('button');
        removeBtn.textContent = 'Remove';
        removeBtn.className = 'remove-template-btn';
        removeBtn.addEventListener('click', function() {
            itemDiv.remove();
        });
        
        itemDiv.appendChild(title);
        itemDiv.appendChild(description);
        itemDiv.appendChild(removeBtn);
        
        return itemDiv;
    }
    
    // Add template items button
    addTemplateBtn.addEventListener('click', createTemplateItems);
    
    // Clear template items button
    clearTemplateBtn.addEventListener('click', function() {
        templateContainer.innerHTML = '';
        currentTemplateIndex = 0;
    });
    
    // Add initial template items
    createTemplateItems();
    
    // Final enhancement: add keyboard shortcuts
    document.addEventListener('keydown', function(e) {
        // Ctrl/Cmd + Enter to submit form
        if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
            const submitBtn = document.querySelector('button[type="submit"]');
            if (submitBtn) submitBtn.click();
        }
        
        // Ctrl/Cmd + T to add template items
        if ((e.ctrlKey || e.metaKey) && e.key === 't') {
            e.preventDefault();
            addTemplateBtn.click();
        }
        
        // Ctrl/Cmd + K to clear all template items
        if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
            e.preventDefault();
            clearTemplateBtn.click();
        }
    });
    
    // Add performance monitoring
    const performanceSection = document.createElement('section');
    performanceSection.className = 'performance-section';
    performanceSection.innerHTML = `
        <h2>Performance & Statistics</h2>
        <div class="performance-info">
            <p><strong>DOM Elements:</strong> <span id="elementCount">0</span></p>
            <p><strong>Event Listeners:</strong> <span id="eventCount">0</span></p>
            <p><strong>Page Load Time:</strong> <span id="loadTime">0</span>ms</p>
        </div>
    `;
    
    // Insert performance section at the end
    const main = document.querySelector('main');
    main.appendChild(performanceSection);
    
    // Update performance stats
    function updatePerformanceStats() {
        const elementCount = document.querySelectorAll('*').length;
        const eventCount = document.querySelectorAll('button, input, form').length;
        const loadTime = performance.now().toFixed(2);
        
        document.getElementById('elementCount').textContent = elementCount;
        document.getElementById('eventCount').textContent = eventCount;
        document.getElementById('loadTime').textContent = loadTime;
    }
    
    // Update stats after a short delay to ensure all elements are loaded
    setTimeout(updatePerformanceStats, 100);
    
    // Final error handling and validation
    window.addEventListener('error', function(e) {
        console.error('Application error:', e.error);
        // Gracefully handle any errors
    });
    
    // Ensure all required elements exist
    const requiredElements = ['userForm', 'userInfo', 'colorBtn', 'addItemBtn', 'itemList'];
    requiredElements.forEach(id => {
        if (!document.getElementById(id)) {
            console.warn(`Required element with id '${id}' not found`);
        }
    });
    
}); 