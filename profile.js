// Profile page functionality for Radiant Route

document.addEventListener('DOMContentLoaded', function() {
    // Check if user is logged in
    const currentUser = localStorage.getItem('currentUser');
    
    if (!currentUser) {
        // Redirect to home page if not logged in
        window.location.href = 'index.html';
        return;
    }
    
    // Parse user data
    const userData = JSON.parse(currentUser);
    
    // Populate user information
    populateUserInfo(userData);
    
    // Setup tab navigation
    setupTabNavigation();
    
    // Setup form submissions
    setupFormSubmissions(userData);
    
    // Setup subscription actions
    setupSubscriptionActions(userData);
    
    // Setup earnings functionality
    setupEarningsFunctionality();
    
    // Setup logout button
    document.querySelector('.logout-btn').addEventListener('click', function() {
        logout();
    });
});

// Populate user information
function populateUserInfo(userData) {
    // Set avatar initial
    document.getElementById('avatar-initial').textContent = userData.name.charAt(0);
    
    // Set name and email
    document.getElementById('profile-name').textContent = userData.name;
    document.getElementById('profile-email').textContent = userData.email;
    
    // Set plan badge
    const planBadge = document.getElementById('profile-plan');
    if (userData.isPremium) {
        planBadge.textContent = 'Premium Plan';
        planBadge.style.backgroundColor = '#FFD700';
    } else {
        planBadge.textContent = 'Basic Plan';
    }
    
    // Set form values
    document.getElementById('update-name').value = userData.name;
    document.getElementById('update-email').value = userData.email;
    
    // Show appropriate plan details
    if (userData.isPremium) {
        document.getElementById('basic-plan-details').style.display = 'none';
        document.getElementById('premium-plan-details').style.display = 'block';
        document.getElementById('current-plan-name').textContent = 'Premium';
        
        // Set next billing date (30 days from account creation)
        const createdDate = new Date(userData.createdAt);
        const nextBillingDate = new Date(createdDate);
        nextBillingDate.setDate(nextBillingDate.getDate() + 30);
        
        document.getElementById('next-billing-date').textContent = nextBillingDate.toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'long',
            day: 'numeric'
        });
    } else {
        document.getElementById('current-plan-name').textContent = 'Basic';
    }
}

// Setup tab navigation
function setupTabNavigation() {
    const menuItems = document.querySelectorAll('.profile-menu li[data-tab]');
    const tabs = document.querySelectorAll('.profile-tab');
    
    menuItems.forEach(item => {
        item.addEventListener('click', function() {
            // Remove active class from all menu items
            menuItems.forEach(i => i.classList.remove('active'));
            
            // Add active class to clicked menu item
            this.classList.add('active');
            
            // Hide all tabs
            tabs.forEach(tab => tab.classList.remove('active'));
            
            // Show selected tab
            const tabId = this.getAttribute('data-tab');
            document.getElementById(tabId).classList.add('active');
        });
    });
}

// Setup form submissions
function setupFormSubmissions(userData) {
    // Account settings form
    const profileForm = document.querySelector('.profile-form');
    
    if (profileForm) {
        profileForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const name = document.getElementById('update-name').value;
            const email = document.getElementById('update-email').value;
            const password = document.getElementById('update-password').value;
            const confirmPassword = document.getElementById('confirm-update-password').value;
            
            // Validate email
            if (!validateEmail(email)) {
                showNotification('Please enter a valid email address', 'error');
                return;
            }
            
            // Check if passwords match if provided
            if (password && password !== confirmPassword) {
                showNotification('Passwords do not match', 'error');
                return;
            }
            
            // Get users from local storage
            const users = JSON.parse(localStorage.getItem('users') || '[]');
            
            // Find user index
            const userIndex = users.findIndex(u => u.id === userData.id);
            
            if (userIndex !== -1) {
                // Update user data
                users[userIndex].name = name;
                users[userIndex].email = email;
                
                // Update password if provided
                if (password) {
                    users[userIndex].password = password;
                }
                
                // Save updated users to local storage
                localStorage.setItem('users', JSON.stringify(users));
                
                // Update current user in local storage
                const updatedUser = users[userIndex];
                localStorage.setItem('currentUser', JSON.stringify(updatedUser));
                
                // Update UI
                document.getElementById('avatar-initial').textContent = name.charAt(0);
                document.getElementById('profile-name').textContent = name;
                document.getElementById('profile-email').textContent = email;
                
                // Clear password fields
                document.getElementById('update-password').value = '';
                document.getElementById('confirm-update-password').value = '';
                
                // Show success message
                showNotification('Profile updated successfully', 'success');
            }
        });
    }
}

// Setup subscription actions
function setupSubscriptionActions(userData) {
    // Upgrade button
    const upgradeBtn = document.getElementById('upgrade-btn');
    
    if (upgradeBtn) {
        upgradeBtn.addEventListener('click', function() {
            // Show payment modal
            showPaymentModal(userData);
        });
    }
    
    // Cancel button
    const cancelBtn = document.getElementById('cancel-btn');
    
    if (cancelBtn) {
        cancelBtn.addEventListener('click', function() {
            // Show confirmation modal
            showCancelConfirmation(userData);
        });
    }
}

// Show payment modal
function showPaymentModal(userData) {
    // Create modal container
    const modalContainer = document.createElement('div');
    modalContainer.className = 'payment-modal-container';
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
    modalContent.className = 'payment-modal';
    modalContent.style.backgroundColor = '#fff';
    modalContent.style.borderRadius = '8px';
    modalContent.style.padding = '2rem';
    modalContent.style.width = '90%';
    modalContent.style.maxWidth = '500px';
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
    
    // Create payment form
    const paymentForm = document.createElement('form');
    paymentForm.className = 'payment-form';
    paymentForm.innerHTML = `
        <h2 style="color: var(--primary-color); margin-bottom: 1.5rem; text-align: center;">Upgrade to Premium</h2>
        
        <div class="plan-summary" style="background-color: #f9f9f9; padding: 1rem; border-radius: var(--border-radius); margin-bottom: 1.5rem;">
            <h3 style="margin-bottom: 0.5rem;">Premium Plan</h3>
            <p style="margin-bottom: 0.5rem;">₹129/month</p>
            <ul style="list-style: none; margin-bottom: 0;">
                <li style="margin-bottom: 0.5rem; display: flex; align-items: center; gap: 0.5rem;"><i class="fas fa-check" style="color: #4CAF50;"></i> Advanced Skin Quiz</li>
                <li style="margin-bottom: 0.5rem; display: flex; align-items: center; gap: 0.5rem;"><i class="fas fa-check" style="color: #4CAF50;"></i> Unlimited Product Recommendations</li>
                <li style="margin-bottom: 0.5rem; display: flex; align-items: center; gap: 0.5rem;"><i class="fas fa-check" style="color: #4CAF50;"></i> Face Scanner with Detailed Analysis</li>
                <li style="margin-bottom: 0.5rem; display: flex; align-items: center; gap: 0.5rem;"><i class="fas fa-check" style="color: #4CAF50;"></i> Unlimited AI Chatbot Access</li>
            </ul>
        </div>
        
        <div class="form-group" style="margin-bottom: 1.5rem;">
            <label for="card-number" style="display: block; margin-bottom: 0.5rem; font-weight: 500;">Card Number</label>
            <input type="text" id="card-number" placeholder="1234 5678 9012 3456" required style="width: 100%; padding: 0.75rem; border: 1px solid #ddd; border-radius: var(--border-radius);">
        </div>
        
        <div style="display: flex; gap: 1rem; margin-bottom: 1.5rem;">
            <div class="form-group" style="flex: 1;">
                <label for="expiry-date" style="display: block; margin-bottom: 0.5rem; font-weight: 500;">Expiry Date</label>
                <input type="text" id="expiry-date" placeholder="MM/YY" required style="width: 100%; padding: 0.75rem; border: 1px solid #ddd; border-radius: var(--border-radius);">
            </div>
            
            <div class="form-group" style="flex: 1;">
                <label for="cvv" style="display: block; margin-bottom: 0.5rem; font-weight: 500;">CVV</label>
                <input type="text" id="cvv" placeholder="123" required style="width: 100%; padding: 0.75rem; border: 1px solid #ddd; border-radius: var(--border-radius);">
            </div>
        </div>
        
        <div class="form-group" style="margin-bottom: 1.5rem;">
            <label for="card-name" style="display: block; margin-bottom: 0.5rem; font-weight: 500;">Name on Card</label>
            <input type="text" id="card-name" required style="width: 100%; padding: 0.75rem; border: 1px solid #ddd; border-radius: var(--border-radius);">
        </div>
        
        <button type="submit" style="width: 100%; padding: 0.75rem; background-color: var(--primary-color); color: white; border: none; border-radius: var(--border-radius); font-weight: 600; cursor: pointer;">Pay ₹129</button>
        
        <p style="text-align: center; margin-top: 1rem; font-size: 0.9rem; color: #666;">You will be charged ₹129 monthly. Cancel anytime.</p>
    `;
    
    // Add event listener to payment form
    paymentForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Get users from local storage
        const users = JSON.parse(localStorage.getItem('users') || '[]');
        
        // Find user index
        const userIndex = users.findIndex(u => u.id === userData.id);
        
        if (userIndex !== -1) {
            // Update user to premium
            users[userIndex].isPremium = true;
            
            // Save updated users to local storage
            localStorage.setItem('users', JSON.stringify(users));
            
            // Update current user in local storage
            const updatedUser = users[userIndex];
            localStorage.setItem('currentUser', JSON.stringify(updatedUser));
            
            // Close modal
            document.body.removeChild(modalContainer);
            
            // Show success message
            showNotification('Upgrade to Premium successful!', 'success');
            
            // Reload page to update UI
            setTimeout(() => {
                window.location.reload();
            }, 1500);
        }
    });
    
    // Append elements to DOM
    modalContent.appendChild(closeButton);
    modalContent.appendChild(paymentForm);
    modalContainer.appendChild(modalContent);
    document.body.appendChild(modalContainer);
}

// Show cancel confirmation
function showCancelConfirmation(userData) {
    // Create modal container
    const modalContainer = document.createElement('div');
    modalContainer.className = 'cancel-modal-container';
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
    modalContent.className = 'cancel-modal';
    modalContent.style.backgroundColor = '#fff';
    modalContent.style.borderRadius = '8px';
    modalContent.style.padding = '2rem';
    modalContent.style.width = '90%';
    modalContent.style.maxWidth = '500px';
    modalContent.style.position = 'relative';
    modalContent.style.textAlign = 'center';
    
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
    
    // Create confirmation content
    const confirmationContent = document.createElement('div');
    confirmationContent.innerHTML = `
        <h2 style="color: var(--dark-color); margin-bottom: 1.5rem;">Cancel Premium Subscription?</h2>
        
        <p style="margin-bottom: 2rem;">Are you sure you want to cancel your Premium subscription? You will lose access to all Premium features at the end of your current billing period.</p>
        
        <div style="display: flex; gap: 1rem; justify-content: center;">
            <button id="confirm-cancel" style="padding: 0.75rem 1.5rem; background-color: #F44336; color: white; border: none; border-radius: var(--border-radius); font-weight: 600; cursor: pointer;">Yes, Cancel</button>
            
            <button id="keep-subscription" style="padding: 0.75rem 1.5rem; background-color: var(--secondary-color); color: white; border: none; border-radius: var(--border-radius); font-weight: 600; cursor: pointer;">Keep Subscription</button>
        </div>
    `;
    
    // Append elements to DOM
    modalContent.appendChild(closeButton);
    modalContent.appendChild(confirmationContent);
    modalContainer.appendChild(modalContent);
    document.body.appendChild(modalContainer);
    
    // Add event listeners to buttons
    document.getElementById('confirm-cancel').addEventListener('click', function() {
        // Get users from local storage
        const users = JSON.parse(localStorage.getItem('users') || '[]');
        
        // Find user index
        const userIndex = users.findIndex(u => u.id === userData.id);
        
        if (userIndex !== -1) {
            // Update user to basic
            users[userIndex].isPremium = false;
            
            // Save updated users to local storage
            localStorage.setItem('users', JSON.stringify(users));
            
            // Update current user in local storage
            const updatedUser = users[userIndex];
            localStorage.setItem('currentUser', JSON.stringify(updatedUser));
            
            // Close modal
            document.body.removeChild(modalContainer);
            
            // Show success message
            showNotification('Subscription cancelled successfully', 'success');
            
            // Reload page to update UI
            setTimeout(() => {
                window.location.reload();
            }, 1500);
        }
    });
    
    document.getElementById('keep-subscription').addEventListener('click', function() {
        // Close modal
        document.body.removeChild(modalContainer);
    });
}

// Setup earnings functionality
function setupEarningsFunctionality() {
    // Copy referral link button
    const copyLinkBtn = document.getElementById('copy-link-btn');
    
    if (copyLinkBtn) {
        copyLinkBtn.addEventListener('click', function() {
            const referralLink = document.getElementById('referral-link');
            
            // Select the text
            referralLink.select();
            referralLink.setSelectionRange(0, 99999); // For mobile devices
            
            // Copy the text
            document.execCommand('copy');
            
            // Show success message
            showNotification('Referral link copied to clipboard', 'success');
        });
    }
    
    // Share buttons
    const shareButtons = document.querySelectorAll('.share-btn');
    
    shareButtons.forEach(button => {
        button.addEventListener('click', function() {
            const referralLink = document.getElementById('referral-link').value;
            const message = 'Check out Radiant Route for personalized skincare recommendations! ';
            
            let shareUrl = '';
            
            if (this.classList.contains('facebook')) {
                shareUrl = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(referralLink)}&quote=${encodeURIComponent(message)}`;
            } else if (this.classList.contains('twitter')) {
                shareUrl = `https://twitter.com/intent/tweet?text=${encodeURIComponent(message)}&url=${encodeURIComponent(referralLink)}`;
            } else if (this.classList.contains('whatsapp')) {
                shareUrl = `https://api.whatsapp.com/send?text=${encodeURIComponent(message + referralLink)}`;
            }
            
            // Open share dialog
            window.open(shareUrl, '_blank', 'width=600,height=400');
        });
    });
}

// Validate email
function validateEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}

// Logout function
function logout() {
    // Remove current user from local storage
    localStorage.removeItem('currentUser');
    
    // Redirect to home page
    window.location.href = 'index.html';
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