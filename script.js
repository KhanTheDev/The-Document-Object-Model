// Wait for DOM to load
document.addEventListener('DOMContentLoaded', function() {
    
    // Get form element
    const form = document.getElementById('userForm');
    const userInfoDiv = document.getElementById('userInfo');
    
    // Form submission handler
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Get form data
        const name = document.getElementById('name').value;
        const email = document.getElementById('email').value;
        const age = document.getElementById('age').value;
        
        // Validate form
        if (!name || !email) {
            alert('Please fill in all required fields');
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
    const colorBtn = document.getElementById('colorBtn');
    colorBtn.addEventListener('click', function() {
        const colors = ['#f4f4f4', '#e8f5e8', '#fff0f0', '#f0f0ff', '#fff8e1'];
        const randomColor = colors[Math.floor(Math.random() * colors.length)];
        document.body.style.backgroundColor = randomColor;
    });
    
    // Add item button
    const addItemBtn = document.getElementById('addItemBtn');
    const itemList = document.getElementById('itemList');
    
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
    
}); 