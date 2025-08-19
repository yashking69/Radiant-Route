// Authentication functionality for Radiant Route

// Admin email for website editing access
const ADMIN_EMAIL = "yashvd6@gmail.com";

document.addEventListener('DOMContentLoaded', function() {
    // Get authentication buttons
    const loginBtn = document.querySelector('.login-btn');
    const signupBtn = document.querySelector('.signup-btn');
    const authButtonsInMenu = document.querySelectorAll('.auth-buttons button');
    
    // Add event listeners to all auth buttons
    if (loginBtn) loginBtn.addEventListener('click', openLoginModal);
    if (signupBtn) signupBtn.addEventListener('click', openSignupModal);
    
    // For auth buttons that might be in mobile menu
    authButtonsInMenu.forEach(button => {
        if (button.classList.contains('login-btn')) {
            button.addEventListener('click', openLoginModal);
        } else if (button.classList.contains('signup-btn')) {
            button.addEventListener('click', openSignupModal);
        }
    });
    
    // Check if user is logged in
    checkAuthStatus();
});

// Function to check if user is logged in
function checkAuthStatus() {
    const currentUser = localStorage.getItem('currentUser');
    
    if (currentUser) {
        // User is logged in
        const userData = JSON.parse(currentUser);
        updateUIForLoggedInUser(userData);
    }
}

// Update UI for logged in user
function updateUIForLoggedInUser(userData) {
    // Get auth buttons container
    const authButtons = document.querySelector('.auth-buttons');
    
    if (authButtons) {
        // Clear existing buttons
        authButtons.innerHTML = '';
        
        // Create user profile button
        const profileBtn = document.createElement('div');
        profileBtn.className = 'user-profile';
        
        // Check if user is admin
        const isAdmin = userData.email === ADMIN_EMAIL;
        
        profileBtn.innerHTML = `
            <div class="user-avatar ${isAdmin ? 'admin-avatar' : ''}">
                <span>${userData.name.charAt(0)}</span>
            </div>
            <span class="user-name">${userData.name}</span>
            <i class="fas fa-chevron-down"></i>
        `;
        
        // Create dropdown menu
        const dropdownMenu = document.createElement('div');
        dropdownMenu.className = 'dropdown-menu';
        
        // Add admin panel option if user is admin
        const adminPanelOption = isAdmin ? `<li><a href="#" id="admin-panel-btn" class="admin-option"><i class="fas fa-crown"></i> Admin Panel</a></li>` : '';
        
        dropdownMenu.innerHTML = `
            <ul>
                <li><a href="#"><i class="fas fa-user"></i> My Profile</a></li>
                <li><a href="#"><i class="fas fa-history"></i> Skin History</a></li>
                <li><a href="#"><i class="fas fa-cog"></i> Settings</a></li>
                ${adminPanelOption}
                <li class="logout"><a href="#"><i class="fas fa-sign-out-alt"></i> Logout</a></li>
            </ul>
        `;
        
        // Add dropdown menu to profile button
        profileBtn.appendChild(dropdownMenu);
        
        // Add profile button to auth buttons container
        authButtons.appendChild(profileBtn);
        
        // Add event listener to toggle dropdown menu
        profileBtn.addEventListener('click', function() {
            dropdownMenu.classList.toggle('active');
        });
        
        // Add event listener to logout button
        const logoutBtn = dropdownMenu.querySelector('.logout');
        logoutBtn.addEventListener('click', function(e) {
            e.preventDefault();
            logout();
        });
        
        // Add event listener to admin panel button if user is admin
        if (isAdmin && dropdownMenu.querySelector('#admin-panel-btn')) {
            dropdownMenu.querySelector('#admin-panel-btn').addEventListener('click', function(e) {
                e.preventDefault();
                openAdminPanel();
            });
        }
        
        // Close dropdown when clicking outside
        document.addEventListener('click', function(e) {
            if (!profileBtn.contains(e.target)) {
                dropdownMenu.classList.remove('active');
            }
        });
    }
    
    // Update plan buttons if user is premium
    if (userData.isPremium) {
        const planBtns = document.querySelectorAll('.plan-btn');
        planBtns.forEach(btn => {
            if (btn.closest('.plan-card.featured')) {
                btn.textContent = 'Current Plan';
                btn.disabled = true;
                btn.style.opacity = '0.7';
                btn.style.cursor = 'default';
            }
        });
    }
}

// Login modal
function openLoginModal() {
    // Create modal container
    const modalContainer = document.createElement('div');
    modalContainer.className = 'auth-modal-container';
    modalContainer.style.position = 'fixed';
    modalContainer.style.top = '0';
    modalContainer.style.left = '0';
    modalContainer.style.width = '100%';
    modalContainer.style.height = '100%';
    modalContainer.style.backgroundColor = 'rgba(0, 0, 0, 0.7)';
    modalContainer.style.display = 'flex';
    modalContainer.style.justifyContent = 'center';
    modalContainer.style.alignItems = 'center';
    modalContainer.style.zIndex = '1001';
    
    // Create modal content
    const modalContent = document.createElement('div');
    modalContent.className = 'auth-modal';
    modalContent.style.backgroundColor = '#fff';
    modalContent.style.borderRadius = '8px';
    modalContent.style.padding = '2rem';
    modalContent.style.width = '90%';
    modalContent.style.maxWidth = '400px';
    modalContent.style.position = 'relative';
    
    // Create close button
    const closeButton = document.createElement('button');
    closeButton.innerHTML = '&times;';
    closeButton.style.position = 'absolute';
    closeButton.style.top = '1rem';
    closeButton.style.right = '1rem';
    closeButton.style.background = 'none';
    closeButton.style.border = 'none';
    closeButton.style.fontSize = '1.5rem';
    closeButton.style.cursor = 'pointer';
    closeButton.addEventListener('click', () => {
        document.body.removeChild(modalContainer);
    });
    
    // Create login form
    const loginForm = document.createElement('form');
    loginForm.className = 'login-form';
    loginForm.innerHTML = `
        <h2 style="color: var(--primary-color); margin-bottom: 1.5rem; text-align: center;">Login to Your Account</h2>
        
        <div class="form-group" style="margin-bottom: 1.5rem;">
            <label for="email" style="display: block; margin-bottom: 0.5rem; font-weight: 500;">Email</label>
            <input type="email" id="email" required style="width: 100%; padding: 0.75rem; border: 1px solid #ddd; border-radius: var(--border-radius);">
        </div>
        
        <div class="form-group" style="margin-bottom: 1.5rem;">
            <label for="password" style="display: block; margin-bottom: 0.5rem; font-weight: 500;">Password</label>
            <input type="password" id="password" required style="width: 100%; padding: 0.75rem; border: 1px solid #ddd; border-radius: var(--border-radius);">
        </div>
        
        <div class="form-group" style="margin-bottom: 1.5rem; display: flex; justify-content: space-between; align-items: center;">
            <label style="display: flex; align-items: center;">
                <input type="checkbox" style="margin-right: 0.5rem;">
                <span>Remember me</span>
            </label>
            <a href="#" style="color: var(--primary-color);">Forgot Password?</a>
        </div>
        
        <button type="submit" style="width: 100%; padding: 0.75rem; background-color: var(--primary-color); color: white; border: none; border-radius: var(--border-radius); font-weight: 600; cursor: pointer;">Login</button>
        
        <p style="text-align: center; margin-top: 1.5rem;">Don't have an account? <a href="#" class="switch-to-signup" style="color: var(--primary-color); font-weight: 600;">Sign Up</a></p>
    `;
    
    // Add event listener to login form
    loginForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const email = this.querySelector('#email').value;
        const password = this.querySelector('#password').value;
        
        // Get users from local storage
        const users = JSON.parse(localStorage.getItem('users') || '[]');
        
        // Find user with matching email and password
        const user = users.find(u => u.email === email && u.password === password);
        
        if (user) {
            // Store current user in local storage
            localStorage.setItem('currentUser', JSON.stringify(user));
            
            // Close modal
            document.body.removeChild(modalContainer);
            
            // Update UI
            updateUIForLoggedInUser(user);
            
            // Show success message
            showNotification('Login successful!', 'success');
        } else {
            // Show error message
            showNotification('Invalid email or password', 'error');
        }
    });
    
    // Add event listener to switch to signup
    loginForm.querySelector('.switch-to-signup').addEventListener('click', function(e) {
        e.preventDefault();
        document.body.removeChild(modalContainer);
        openSignupModal();
    });
    
    // Append elements to DOM
    modalContent.appendChild(closeButton);
    modalContent.appendChild(loginForm);
    modalContainer.appendChild(modalContent);
    document.body.appendChild(modalContainer);
}

// Signup modal
function openSignupModal() {
    // Create modal container
    const modalContainer = document.createElement('div');
    modalContainer.className = 'auth-modal-container';
    modalContainer.style.position = 'fixed';
    modalContainer.style.top = '0';
    modalContainer.style.left = '0';
    modalContainer.style.width = '100%';
    modalContainer.style.height = '100%';
    modalContainer.style.backgroundColor = 'rgba(0, 0, 0, 0.7)';
    modalContainer.style.display = 'flex';
    modalContainer.style.justifyContent = 'center';
    modalContainer.style.alignItems = 'center';
    modalContainer.style.zIndex = '1001';
    
    // Create modal content
    const modalContent = document.createElement('div');
    modalContent.className = 'auth-modal';
    modalContent.style.backgroundColor = '#fff';
    modalContent.style.borderRadius = '8px';
    modalContent.style.padding = '2rem';
    modalContent.style.width = '90%';
    modalContent.style.maxWidth = '400px';
    modalContent.style.position = 'relative';
    
    // Create close button
    const closeButton = document.createElement('button');
    closeButton.innerHTML = '&times;';
    closeButton.style.position = 'absolute';
    closeButton.style.top = '1rem';
    closeButton.style.right = '1rem';
    closeButton.style.background = 'none';
    closeButton.style.border = 'none';
    closeButton.style.fontSize = '1.5rem';
    closeButton.style.cursor = 'pointer';
    closeButton.addEventListener('click', () => {
        document.body.removeChild(modalContainer);
    });
    
    // Create signup form
    const signupForm = document.createElement('form');
    signupForm.className = 'signup-form';
    signupForm.innerHTML = `
        <h2 style="color: var(--primary-color); margin-bottom: 1.5rem; text-align: center;">Create an Account</h2>
        
        <div class="form-group" style="margin-bottom: 1.5rem;">
            <label for="name" style="display: block; margin-bottom: 0.5rem; font-weight: 500;">Full Name</label>
            <input type="text" id="name" required style="width: 100%; padding: 0.75rem; border: 1px solid #ddd; border-radius: var(--border-radius);">
        </div>
        
        <div class="form-group" style="margin-bottom: 1.5rem;">
            <label for="email" style="display: block; margin-bottom: 0.5rem; font-weight: 500;">Email</label>
            <input type="email" id="email" required style="width: 100%; padding: 0.75rem; border: 1px solid #ddd; border-radius: var(--border-radius);">
        </div>
        
        <div class="form-group" style="margin-bottom: 1.5rem;">
            <label for="password" style="display: block; margin-bottom: 0.5rem; font-weight: 500;">Password</label>
            <input type="password" id="password" required style="width: 100%; padding: 0.75rem; border: 1px solid #ddd; border-radius: var(--border-radius);">
        </div>
        
        <div class="form-group" style="margin-bottom: 1.5rem;">
            <label for="confirm-password" style="display: block; margin-bottom: 0.5rem; font-weight: 500;">Confirm Password</label>
            <input type="password" id="confirm-password" required style="width: 100%; padding: 0.75rem; border: 1px solid #ddd; border-radius: var(--border-radius);">
        </div>
        
        <div class="form-group" style="margin-bottom: 1.5rem;">
            <label style="display: flex; align-items: flex-start;">
                <input type="checkbox" required style="margin-right: 0.5rem; margin-top: 0.25rem;">
                <span>I agree to the <a href="#" style="color: var(--primary-color);">Terms of Service</a> and <a href="#" style="color: var(--primary-color);">Privacy Policy</a></span>
            </label>
        </div>
        
        <button type="submit" style="width: 100%; padding: 0.75rem; background-color: var(--primary-color); color: white; border: none; border-radius: var(--border-radius); font-weight: 600; cursor: pointer;">Sign Up</button>
        
        <p style="text-align: center; margin-top: 1.5rem;">Already have an account? <a href="#" class="switch-to-login" style="color: var(--primary-color); font-weight: 600;">Login</a></p>
    `;
    
    // Add event listener to signup form
    signupForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const name = this.querySelector('#name').value;
        const email = this.querySelector('#email').value;
        const password = this.querySelector('#password').value;
        const confirmPassword = this.querySelector('#confirm-password').value;
        
        // Validate passwords match
        if (password !== confirmPassword) {
            showNotification('Passwords do not match', 'error');
            return;
        }
        
        // Get users from local storage
        const users = JSON.parse(localStorage.getItem('users') || '[]');
        
        // Check if email already exists
        if (users.some(u => u.email === email)) {
            showNotification('Email already in use', 'error');
            return;
        }
        
        // Create new user
        const newUser = {
            id: Date.now().toString(),
            name,
            email,
            password,
            isPremium: false,
            createdAt: new Date().toISOString()
        };
        
        // Add user to users array
        users.push(newUser);
        
        // Save users to local storage
        localStorage.setItem('users', JSON.stringify(users));
        
        // Store current user in local storage
        localStorage.setItem('currentUser', JSON.stringify(newUser));
        
        // Close modal
        document.body.removeChild(modalContainer);
        
        // Update UI
        updateUIForLoggedInUser(newUser);
        
        // Show success message
        showNotification('Account created successfully!', 'success');
    });
    
    // Add event listener to switch to login
    signupForm.querySelector('.switch-to-login').addEventListener('click', function(e) {
        e.preventDefault();
        document.body.removeChild(modalContainer);
        openLoginModal();
    });
    
    // Append elements to DOM
    modalContent.appendChild(closeButton);
    modalContent.appendChild(signupForm);
    modalContainer.appendChild(modalContent);
    document.body.appendChild(modalContainer);
}

// Logout function
function logout() {
    // Clear current user from local storage
    localStorage.removeItem('currentUser');
    
    // Reload page to reset UI
    window.location.reload();
}

// Admin Panel function
function openAdminPanel() {
    // Create modal for admin panel
    const adminModal = document.createElement('div');
    adminModal.className = 'modal admin-modal';
    adminModal.innerHTML = `
        <div class="modal-content">
            <span class="close-btn">&times;</span>
            <h2>Admin Panel</h2>
            <p>Welcome, Administrator (${ADMIN_EMAIL})</p>
            <div class="admin-options">
                <div class="admin-option-card">
                    <h3>Website Editor</h3>
                    <p>Edit website content and styling</p>
                    <button class="primary-btn">Open Editor</button>
                </div>
                <div class="admin-option-card">
                    <h3>User Management</h3>
                    <p>Manage user accounts and permissions</p>
                    <button class="primary-btn">Manage Users</button>
                </div>
                <div class="admin-option-card">
                    <h3>Analytics</h3>
                    <p>View website analytics and statistics</p>
                    <button class="primary-btn">View Analytics</button>
                </div>
            </div>
        </div>
    `;
    
    // Add modal to body
    document.body.appendChild(adminModal);
    
    // Show modal
    setTimeout(() => {
        adminModal.classList.add('active');
    }, 10);
    
    // Close modal when clicking close button
    const closeBtn = adminModal.querySelector('.close-btn');
    closeBtn.addEventListener('click', () => {
        adminModal.classList.remove('active');
        setTimeout(() => {
            adminModal.remove();
        }, 300);
    });
    
    // Close modal when clicking outside
    adminModal.addEventListener('click', (e) => {
        if (e.target === adminModal) {
            adminModal.classList.remove('active');
            setTimeout(() => {
                adminModal.remove();
            }, 300);
        }
    });
    
    // Add event listeners to buttons
    const editorBtn = adminModal.querySelector('.admin-option-card:nth-child(1) button');
    editorBtn.addEventListener('click', () => {
        showNotification('Website editor access granted for ' + ADMIN_EMAIL, 'success');
    });
}

// Show notification
function showNotification(message, type) {
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.textContent = message;
    
    // Style notification
    notification.style.position = 'fixed';
    notification.style.bottom = '20px';
    notification.style.right = '20px';
    notification.style.padding = '1rem 2rem';
    notification.style.borderRadius = 'var(--border-radius)';
    notification.style.color = '#fff';
    notification.style.fontWeight = '500';
    notification.style.zIndex = '1002';
    notification.style.boxShadow = 'var(--box-shadow)';
    
    // Set background color based on type
    if (type === 'success') {
        notification.style.backgroundColor = '#4CAF50';
    } else if (type === 'error') {
        notification.style.backgroundColor = '#F44336';
    } else if (type === 'info') {
        notification.style.backgroundColor = '#2196F3';
    }
    
    // Add notification to DOM
    document.body.appendChild(notification);
    
    // Remove notification after 3 seconds
    setTimeout(() => {
        notification.style.opacity = '0';
        notification.style.transition = 'opacity 0.5s ease';
        
        setTimeout(() => {
            document.body.removeChild(notification);
        }, 500);
    }, 3000);
}