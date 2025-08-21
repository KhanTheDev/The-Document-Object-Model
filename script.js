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
    
}); 