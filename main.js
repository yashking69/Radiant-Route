document.addEventListener('DOMContentLoaded', function() {
    // Mobile Navigation Toggle
    const hamburger = document.querySelector('.hamburger');
    const navLinks = document.querySelector('.nav-links');
    const authButtons = document.querySelector('.auth-buttons');
    
    // Initialize AI Chatbot and Skin Quiz
    initChatbot();
    initSkinQuiz();
    
    if (hamburger) {
        hamburger.addEventListener('click', function() {
            this.classList.toggle('active');
            
            // Create mobile menu if it doesn't exist
            let mobileMenu = document.querySelector('.mobile-menu');
            
            if (!mobileMenu) {
                mobileMenu = document.createElement('div');
                mobileMenu.className = 'mobile-menu';
                
                // Clone nav links
                const navLinksClone = navLinks.cloneNode(true);
                mobileMenu.appendChild(navLinksClone);
                
                // Clone auth buttons
                const authButtonsClone = authButtons.cloneNode(true);
                mobileMenu.appendChild(authButtonsClone);
                
                // Append to body
                document.body.appendChild(mobileMenu);
                
                // Add styles
                mobileMenu.style.position = 'fixed';
                mobileMenu.style.top = '70px';
                mobileMenu.style.left = '0';
                mobileMenu.style.width = '100%';
                mobileMenu.style.backgroundColor = '#fff';
                mobileMenu.style.padding = '2rem';
                mobileMenu.style.boxShadow = '0 5px 15px rgba(0, 0, 0, 0.1)';
                mobileMenu.style.display = 'none';
                mobileMenu.style.flexDirection = 'column';
                mobileMenu.style.gap = '2rem';
                mobileMenu.style.zIndex = '999';
                
                // Style nav links in mobile menu
                const mobileNavLinks = mobileMenu.querySelector('.nav-links');
                mobileNavLinks.style.flexDirection = 'column';
                mobileNavLinks.style.alignItems = 'center';
                
                // Style auth buttons in mobile menu
                const mobileAuthButtons = mobileMenu.querySelector('.auth-buttons');
                mobileAuthButtons.style.flexDirection = 'column';
                mobileAuthButtons.style.width = '100%';
                
                const mobileAuthButtonsList = mobileAuthButtons.querySelectorAll('button');
                mobileAuthButtonsList.forEach(button => {
                    button.style.width = '100%';
                    button.style.margin = '0.5rem 0';
                });
            }
            
            // Toggle mobile menu
            mobileMenu.style.display = mobileMenu.style.display === 'none' ? 'flex' : 'none';
        });
    }
    
    // Smooth scrolling for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);
            
            if (targetElement) {
                window.scrollTo({
                    top: targetElement.offsetTop - 80, // Adjust for header height
                    behavior: 'smooth'
                });
                
                // Close mobile menu if open
                const mobileMenu = document.querySelector('.mobile-menu');
                if (mobileMenu && mobileMenu.style.display === 'flex') {
                    mobileMenu.style.display = 'none';
                    hamburger.classList.remove('active');
                }
            }
        });
    });
    
    // Initialize Skin Quiz functionality
    function initSkinQuiz() {
        // Add class to skin quiz buttons for easier selection
        const allButtons = document.querySelectorAll('button');
        allButtons.forEach(button => {
            if (button.textContent.includes('Take Skin Quiz') || 
                button.textContent.includes('Start Quiz') ||
                button.textContent.includes('Get Started')) {
                button.classList.add('quiz-btn');
            }
        });
        
        // Select buttons with appropriate classes
        const primaryButtons = document.querySelectorAll('.primary-btn');
        const quizButtons = document.querySelectorAll('.quiz-btn');
        
        // Add event listeners
        primaryButtons.forEach(button => {
            button.addEventListener('click', openSkinQuiz);
        });
        
        quizButtons.forEach(button => {
            button.addEventListener('click', openSkinQuiz);
        });
        
        // Add event listener to skin quiz link in footer
        const skinQuizLink = document.querySelector('a[href="#"]');
        if (skinQuizLink && skinQuizLink.textContent.includes('Skin Quiz')) {
            skinQuizLink.addEventListener('click', function(e) {
                e.preventDefault();
                openSkinQuiz();
            });
        }
    }
    
    function openSkinQuiz() {
        // Create modal container
        const modalContainer = document.createElement('div');
        modalContainer.className = 'quiz-modal-container';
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
        modalContent.className = 'quiz-modal';
        modalContent.style.backgroundColor = '#fff';
        modalContent.style.borderRadius = '8px';
        modalContent.style.padding = '2rem';
        modalContent.style.width = '90%';
        modalContent.style.maxWidth = '600px';
        modalContent.style.maxHeight = '80vh';
        modalContent.style.overflowY = 'auto';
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
        
        // Create quiz content
        const quizContent = document.createElement('div');
        quizContent.className = 'quiz-content';
        
        // Quiz header
        const quizHeader = document.createElement('div');
        quizHeader.className = 'quiz-header';
        quizHeader.innerHTML = `
            <div style="background: linear-gradient(135deg, var(--primary-color), var(--secondary-color)); padding: 1.5rem; margin: -2rem -2rem 2rem -2rem; border-radius: 8px 8px 0 0; text-align: center;">
                <h2 style="color: white; margin-bottom: 0.5rem;">Skin Type Quiz</h2>
                <p style="color: rgba(255, 255, 255, 0.9); margin-bottom: 0;">Answer a few questions to get personalized skincare recommendations</p>
            </div>
        `;
        
        // Quiz form
        const quizForm = document.createElement('form');
        quizForm.className = 'quiz-form';
        quizForm.innerHTML = `
            <div class="quiz-question" style="margin-bottom: 2rem;">
                <h3 style="margin-bottom: 1rem;">1. How would you describe your skin?</h3>
                <div class="quiz-options" style="display: flex; flex-direction: column; gap: 0.5rem;">
                    <label style="display: flex; align-items: center;">
                        <input type="radio" name="skin_type" value="dry" style="margin-right: 0.5rem;">
                        Dry (feels tight, flaky)
                    </label>
                    <label style="display: flex; align-items: center;">
                        <input type="radio" name="skin_type" value="oily" style="margin-right: 0.5rem;">
                        Oily (shiny, especially T-zone)
                    </label>
                    <label style="display: flex; align-items: center;">
                        <input type="radio" name="skin_type" value="combination" style="margin-right: 0.5rem;">
                        Combination (oily T-zone, dry cheeks)
                    </label>
                    <label style="display: flex; align-items: center;">
                        <input type="radio" name="skin_type" value="normal" style="margin-right: 0.5rem;">
                        Normal (balanced, not too dry or oily)
                    </label>
                    <label style="display: flex; align-items: center;">
                        <input type="radio" name="skin_type" value="sensitive" style="margin-right: 0.5rem;">
                        Sensitive (easily irritated, redness)
                    </label>
                </div>
            </div>
            
            <div class="quiz-question" style="margin-bottom: 2rem;">
                <h3 style="margin-bottom: 1rem;">2. What are your main skin concerns? (Select all that apply)</h3>
                <div class="quiz-options" style="display: flex; flex-direction: column; gap: 0.5rem;">
                    <label style="display: flex; align-items: center;">
                        <input type="checkbox" name="skin_concerns" value="acne" style="margin-right: 0.5rem;">
                        Acne/Breakouts
                    </label>
                    <label style="display: flex; align-items: center;">
                        <input type="checkbox" name="skin_concerns" value="aging" style="margin-right: 0.5rem;">
                        Fine Lines/Wrinkles
                    </label>
                    <label style="display: flex; align-items: center;">
                        <input type="checkbox" name="skin_concerns" value="dark_spots" style="margin-right: 0.5rem;">
                        Dark Spots/Hyperpigmentation
                    </label>
                    <label style="display: flex; align-items: center;">
                        <input type="checkbox" name="skin_concerns" value="dullness" style="margin-right: 0.5rem;">
                        Dullness/Uneven Texture
                    </label>
                    <label style="display: flex; align-items: center;">
                        <input type="checkbox" name="skin_concerns" value="redness" style="margin-right: 0.5rem;">
                        Redness/Inflammation
                    </label>
                </div>
            </div>
            
            <div class="quiz-question" style="margin-bottom: 2rem;">
                <h3 style="margin-bottom: 1rem;">3. How often do you wear sunscreen?</h3>
                <div class="quiz-options" style="display: flex; flex-direction: column; gap: 0.5rem;">
                    <label style="display: flex; align-items: center;">
                        <input type="radio" name="sunscreen" value="daily" style="margin-right: 0.5rem;">
                        Daily, rain or shine
                    </label>
                    <label style="display: flex; align-items: center;">
                        <input type="radio" name="sunscreen" value="sometimes" style="margin-right: 0.5rem;">
                        Sometimes, when it's sunny
                    </label>
                    <label style="display: flex; align-items: center;">
                        <input type="radio" name="sunscreen" value="rarely" style="margin-right: 0.5rem;">
                        Rarely or only at the beach
                    </label>
                    <label style="display: flex; align-items: center;">
                        <input type="radio" name="sunscreen" value="never" style="margin-right: 0.5rem;">
                        Never
                    </label>
                </div>
            </div>
            
            <div class="quiz-question" style="margin-bottom: 2rem;">
                <h3 style="margin-bottom: 1rem;">4. What is your current skincare routine?</h3>
                <div class="quiz-options" style="display: flex; flex-direction: column; gap: 0.5rem;">
                    <label style="display: flex; align-items: center;">
                        <input type="radio" name="routine" value="minimal" style="margin-right: 0.5rem;">
                        Minimal (cleanser and moisturizer)
                    </label>
                    <label style="display: flex; align-items: center;">
                        <input type="radio" name="routine" value="basic" style="margin-right: 0.5rem;">
                        Basic (cleanser, moisturizer, sunscreen)
                    </label>
                    <label style="display: flex; align-items: center;">
                        <input type="radio" name="routine" value="intermediate" style="margin-right: 0.5rem;">
                        Intermediate (includes serums or treatments)
                    </label>
                    <label style="display: flex; align-items: center;">
                        <input type="radio" name="routine" value="advanced" style="margin-right: 0.5rem;">
                        Advanced (multi-step routine with various products)
                    </label>
                </div>
            </div>
            
            <div class="quiz-question" style="margin-bottom: 2rem;">
                <h3 style="margin-bottom: 1rem;">5. What is your age range?</h3>
                <div class="quiz-options" style="display: flex; flex-direction: column; gap: 0.5rem;">
                    <label style="display: flex; align-items: center;">
                        <input type="radio" name="age" value="under20" style="margin-right: 0.5rem;">
                        Under 20
                    </label>
                    <label style="display: flex; align-items: center;">
                        <input type="radio" name="age" value="20-30" style="margin-right: 0.5rem;">
                        20-30
                    </label>
                    <label style="display: flex; align-items: center;">
                        <input type="radio" name="age" value="31-40" style="margin-right: 0.5rem;">
                        31-40
                    </label>
                    <label style="display: flex; align-items: center;">
                        <input type="radio" name="age" value="41-50" style="margin-right: 0.5rem;">
                        41-50
                    </label>
                    <label style="display: flex; align-items: center;">
                        <input type="radio" name="age" value="over50" style="margin-right: 0.5rem;">
                        Over 50
                    </label>
                </div>
            </div>
            
            <button type="submit" style="background: linear-gradient(135deg, var(--accent-color-3), var(--secondary-color)); color: white; padding: 1rem 2rem; border: none; border-radius: 8px; font-weight: 600; cursor: pointer; width: 100%; transition: all 0.3s ease; box-shadow: 0 4px 15px rgba(6, 214, 160, 0.3);">Get My Results</button>
        `;
        
        // Add event listener to form
        quizForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Replace form with loading indicator
            quizContent.innerHTML = `
                <div style="text-align: center; padding: 3rem 0;">
                    <div class="loading-spinner" style="border: 4px solid #f3f3f3; border-top: 4px solid var(--accent-color-3); border-right: 4px solid var(--accent-color-2); border-bottom: 4px solid var(--accent-color-4); border-radius: 50%; width: 50px; height: 50px; animation: spin 2s linear infinite; margin: 0 auto 2rem;"></div>
                    <h3 style="color: var(--secondary-color);">Analyzing your responses...</h3>
                    <p>Our AI is creating your personalized skincare recommendations</p>
                </div>
            `;
            
            // Add spinner animation
            const style = document.createElement('style');
            style.innerHTML = `
                @keyframes spin {
                    0% { transform: rotate(0deg); }
                    100% { transform: rotate(360deg); }
                }
            `;
            document.head.appendChild(style);
            
            // Simulate AI processing (would be replaced with actual API call)
            setTimeout(() => {
                showQuizResults();
            }, 3000);
        });
        
        function showQuizResults() {
            // Replace loading with results
            quizContent.innerHTML = `
                <div class="quiz-results">
                    <div style="text-align: center; margin-bottom: 2rem;">
                        <i class="fas fa-check-circle" style="font-size: 3rem; color: var(--accent-color-2); margin-bottom: 1rem;"></i>
                        <h2 style="background: linear-gradient(135deg, var(--accent-color-3), var(--secondary-color)); -webkit-background-clip: text; -webkit-text-fill-color: transparent; margin-bottom: 0.5rem;">Your Skin Analysis</h2>
                        <p>Based on your responses, we've created your personalized skincare profile</p>
                    </div>
                    
                    <div style="background: linear-gradient(135deg, rgba(255,255,255,0.9), rgba(255,255,255,0.8)), var(--gradient-bg-2); border-radius: 12px; padding: 1.5rem; margin-bottom: 2rem; box-shadow: 0 8px 20px rgba(0,0,0,0.1);">
                        <h3 style="margin-bottom: 1rem;">Your Skin Type</h3>
                        <p style="font-size: 1.2rem; font-weight: 600; color: var(--primary-color);">Combination Skin</p>
                        <p style="margin-top: 0.5rem;">Your skin tends to be oily in the T-zone but dry on the cheeks and other areas.</p>
                    </div>
                    
                    <div style="background-color: #f7f7f7; border-radius: 8px; padding: 1.5rem; margin-bottom: 2rem;">
                        <h3 style="margin-bottom: 1rem;">Recommended Routine</h3>
                        <ol style="padding-left: 1.5rem;">
                            <li style="margin-bottom: 0.5rem;"><strong>Morning:</strong> Gentle cleanser, hydrating toner, vitamin C serum, oil-free moisturizer, SPF 30+</li>
                            <li style="margin-bottom: 0.5rem;"><strong>Evening:</strong> Double cleanse, exfoliate (2-3x weekly), niacinamide serum, moisturizer</li>
                        </ol>
                    </div>
                    
                    <div style="background-color: #f7f7f7; border-radius: 8px; padding: 1.5rem; margin-bottom: 2rem;">
                        <h3 style="margin-bottom: 1rem;">Product Recommendations</h3>
                        <p style="margin-bottom: 1rem;"><strong>Cleanser:</strong> CeraVe Foaming Facial Cleanser</p>
                        <p style="margin-bottom: 1rem;"><strong>Toner:</strong> Klairs Supple Preparation Facial Toner</p>
                        <p style="margin-bottom: 1rem;"><strong>Serum:</strong> The Ordinary Niacinamide 10% + Zinc 1%</p>
                        <p style="margin-bottom: 1rem;"><strong>Moisturizer:</strong> Neutrogena Hydro Boost Water Gel</p>
                        <p><strong>Sunscreen:</strong> La Roche-Posay Anthelios Ultra Light Fluid SPF 50+</p>
                    </div>
                    
                    <div style="text-align: center;">
                        <p style="margin-bottom: 1rem;">Want more detailed analysis and personalized recommendations?</p>
                        <button style="background-color: var(--primary-color); color: white; padding: 1rem 2rem; border: none; border-radius: 8px; font-weight: 600; cursor: pointer;">Upgrade to Premium</button>
                    </div>
                </div>
            `;
            
            // Add Font Awesome if not already added
            if (!document.querySelector('link[href*="font-awesome"]')) {
                const fontAwesome = document.createElement('link');
                fontAwesome.rel = 'stylesheet';
                fontAwesome.href = 'https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0-beta3/css/all.min.css';
                document.head.appendChild(fontAwesome);
            }
        }
        
        // Assemble modal
        quizContent.appendChild(quizHeader);
        quizContent.appendChild(quizForm);
        modalContent.appendChild(closeButton);
        modalContent.appendChild(quizContent);
        modalContainer.appendChild(modalContent);
        document.body.appendChild(modalContainer);
    }
    
    // Face Scanner Feature
    const faceScanner = document.querySelector('.secondary-btn');
    if (faceScanner) {
        faceScanner.addEventListener('click', openFaceScanner);
    }
    
    function openFaceScanner() {
        // Create modal container
        const modalContainer = document.createElement('div');
        modalContainer.className = 'scanner-modal-container';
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
        modalContent.className = 'scanner-modal';
        modalContent.style.backgroundColor = '#fff';
        modalContent.style.borderRadius = '8px';
        modalContent.style.padding = '2rem';
        modalContent.style.width = '90%';
        modalContent.style.maxWidth = '600px';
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
        
        // Create scanner content
        modalContent.innerHTML += `
            <h2 style="color: var(--primary-color); margin-bottom: 1rem;">AI Face Scanner</h2>
            <p style="margin-bottom: 2rem;">Upload a selfie or use your camera to analyze your skin condition</p>
            
            <div style="display: flex; justify-content: center; gap: 1rem; margin-bottom: 2rem;">
                <button id="upload-photo" style="background-color: var(--primary-color); color: white; padding: 1rem; border: none; border-radius: 8px; font-weight: 600; cursor: pointer; flex: 1;">
                    <i class="fas fa-upload" style="margin-right: 0.5rem;"></i> Upload Photo
                </button>
                <button id="take-photo" style="background-color: var(--secondary-color); color: white; padding: 1rem; border: none; border-radius: 8px; font-weight: 600; cursor: pointer; flex: 1;">
                    <i class="fas fa-camera" style="margin-right: 0.5rem;"></i> Take Photo
                </button>
            </div>
            
            <div id="camera-container" style="display: none; margin-bottom: 2rem;">
                <video id="camera" style="width: 100%; border-radius: 8px;"></video>
                <button id="capture" style="background-color: var(--primary-color); color: white; padding: 0.5rem 1rem; border: none; border-radius: 8px; font-weight: 600; cursor: pointer; margin-top: 1rem;">
                    <i class="fas fa-camera" style="margin-right: 0.5rem;"></i> Capture
                </button>
            </div>
            
            <div id="preview-container" style="display: none; margin-bottom: 2rem;">
                <canvas id="preview" style="width: 100%; border-radius: 8px;"></canvas>
                <div style="display: flex; justify-content: center; gap: 1rem; margin-top: 1rem;">
                    <button id="retake" style="background-color: #ccc; color: #333; padding: 0.5rem 1rem; border: none; border-radius: 8px; font-weight: 600; cursor: pointer;">
                        <i class="fas fa-redo" style="margin-right: 0.5rem;"></i> Retake
                    </button>
                    <button id="analyze" style="background-color: var(--primary-color); color: white; padding: 0.5rem 1rem; border: none; border-radius: 8px; font-weight: 600; cursor: pointer;">
                        <i class="fas fa-search" style="margin-right: 0.5rem;"></i> Analyze Skin
                    </button>
                </div>
            </div>
            
            <p style="font-size: 0.9rem; color: #666;">Note: Premium subscription required for full analysis. Basic users will receive limited results.</p>
        `;
        
        // Add Font Awesome if not already added
        if (!document.querySelector('link[href*="font-awesome"]')) {
            const fontAwesome = document.createElement('link');
            fontAwesome.rel = 'stylesheet';
            fontAwesome.href = 'https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0-beta3/css/all.min.css';
            document.head.appendChild(fontAwesome);
        }
        
        // Assemble modal
        modalContainer.appendChild(modalContent);
        document.body.appendChild(modalContainer);
        
        // Add event listeners for face scanner
        const uploadPhotoBtn = document.getElementById('upload-photo');
        const takePhotoBtn = document.getElementById('take-photo');
        const cameraContainer = document.getElementById('camera-container');
        const previewContainer = document.getElementById('preview-container');
        const camera = document.getElementById('camera');
        const captureBtn = document.getElementById('capture');
        const preview = document.getElementById('preview');
        const retakeBtn = document.getElementById('retake');
        const analyzeBtn = document.getElementById('analyze');
        
        let stream = null;
        
        // Upload photo
        uploadPhotoBtn.addEventListener('click', () => {
            const input = document.createElement('input');
            input.type = 'file';
            input.accept = 'image/*';
            input.onchange = (e) => {
                const file = e.target.files[0];
                if (file) {
                    const reader = new FileReader();
                    reader.onload = (event) => {
                        const img = new Image();
                        img.onload = () => {
                            const ctx = preview.getContext('2d');
                            preview.width = img.width;
                            preview.height = img.height;
                            ctx.drawImage(img, 0, 0);
                            
                            cameraContainer.style.display = 'none';
                            previewContainer.style.display = 'block';
                        };
                        img.src = event.target.result;
                    };
                    reader.readAsDataURL(file);
                }
            };
            input.click();
        });
        
        // Take photo
        takePhotoBtn.addEventListener('click', async () => {
            try {
                stream = await navigator.mediaDevices.getUserMedia({ video: true });
                camera.srcObject = stream;
                camera.play();
                
                cameraContainer.style.display = 'block';
                previewContainer.style.display = 'none';
            } catch (err) {
                console.error('Error accessing camera:', err);
                alert('Could not access camera. Please make sure you have granted camera permissions.');
            }
        });
        
        // Capture photo
        captureBtn.addEventListener('click', () => {
            const ctx = preview.getContext('2d');
            preview.width = camera.videoWidth;
            preview.height = camera.videoHeight;
            ctx.drawImage(camera, 0, 0);
            
            // Stop camera
            if (stream) {
                stream.getTracks().forEach(track => track.stop());
            }
            
            cameraContainer.style.display = 'none';
            previewContainer.style.display = 'block';
        });
        
        // Retake photo
        retakeBtn.addEventListener('click', async () => {
            try {
                stream = await navigator.mediaDevices.getUserMedia({ video: true });
                camera.srcObject = stream;
                camera.play();
                
                cameraContainer.style.display = 'block';
                previewContainer.style.display = 'none';
            } catch (err) {
                console.error('Error accessing camera:', err);
            }
        });
        
        // Analyze skin
        analyzeBtn.addEventListener('click', () => {
            // Replace preview with loading indicator
            previewContainer.innerHTML = `
                <div style="text-align: center; padding: 3rem 0;">
                    <div class="loading-spinner" style="border: 4px solid #f3f3f3; border-top: 4px solid var(--primary-color); border-radius: 50%; width: 50px; height: 50px; animation: spin 2s linear infinite; margin: 0 auto 2rem;"></div>
                    <h3>Analyzing your skin...</h3>
                    <p>Our AI is processing your image</p>
                </div>
            `;
            
            // Add spinner animation
            if (!document.querySelector('style')) {
                const style = document.createElement('style');
                style.innerHTML = `
                    @keyframes spin {
                        0% { transform: rotate(0deg); }
                        100% { transform: rotate(360deg); }
                    }
                `;
                document.head.appendChild(style);
            }
            
            // Simulate AI processing (would be replaced with actual API call)
            setTimeout(() => {
                showScanResults();
            }, 3000);
        });
        
        function showScanResults() {
            // Replace modal content with results
            modalContent.innerHTML = `
                <h2 style="color: var(--primary-color); margin-bottom: 1rem;">Your Skin Analysis Results</h2>
                <p style="margin-bottom: 2rem;">Based on our AI analysis of your skin</p>
                
                <div style="display: flex; margin-bottom: 2rem;">
                    <div style="flex: 1; padding-right: 1rem;">
                        <canvas id="analyzed-image" style="width: 100%; border-radius: 8px;"></canvas>
                    </div>
                    <div style="flex: 1; text-align: left;">
                        <h3 style="margin-bottom: 1rem;">Key Findings:</h3>
                        <ul style="list-style-type: none; padding: 0;">
                            <li style="margin-bottom: 0.5rem; display: flex; align-items: center;">
                                <span style="display: inline-block; width: 12px; height: 12px; background-color: #ff6b6b; border-radius: 50%; margin-right: 0.5rem;"></span>
                                <strong>Hydration Level:</strong> 65% (Moderate)
                            </li>
                            <li style="margin-bottom: 0.5rem; display: flex; align-items: center;">
                                <span style="display: inline-block; width: 12px; height: 12px; background-color: #4ecdc4; border-radius: 50%; margin-right: 0.5rem;"></span>
                                <strong>Oil Production:</strong> High in T-zone
                            </li>
                            <li style="margin-bottom: 0.5rem; display: flex; align-items: center;">
                                <span style="display: inline-block; width: 12px; height: 12px; background-color: #ffe66d; border-radius: 50%; margin-right: 0.5rem;"></span>
                                <strong>Texture:</strong> Some uneven areas
                            </li>
                            <li style="margin-bottom: 0.5rem; display: flex; align-items: center;">
                                <span style="display: inline-block; width: 12px; height: 12px; background-color: #6c5ce7; border-radius: 50%; margin-right: 0.5rem;"></span>
                                <strong>Pores:</strong> Slightly enlarged
                            </li>
                        </ul>
                    </div>
                </div>
                
                <div style="background-color: #f7f7f7; border-radius: 8px; padding: 1.5rem; margin-bottom: 2rem; text-align: left;">
                    <h3 style="margin-bottom: 1rem;">Recommended Products</h3>
                    <p style="margin-bottom: 0.5rem;"><strong>1. Cleanser:</strong> Gentle foaming cleanser for combination skin</p>
                    <p style="margin-bottom: 0.5rem;"><strong>2. Toner:</strong> Balancing toner with niacinamide</p>
                    <p style="margin-bottom: 0.5rem;"><strong>3. Serum:</strong> Hyaluronic acid for hydration</p>
                    <p><strong>4. Moisturizer:</strong> Oil-free gel moisturizer</p>
                </div>
                
                <div style="text-align: center;">
                    <p style="margin-bottom: 1rem;">Unlock full analysis with detailed recommendations</p>
                    <button style="background-color: var(--primary-color); color: white; padding: 1rem 2rem; border: none; border-radius: 8px; font-weight: 600; cursor: pointer;">
                        Upgrade to Premium for ₹129/month
                    </button>
                </div>
                
                <button id="close-results" style="position: absolute; top: 1rem; right: 1rem; background: none; border: none; font-size: 1.5rem; cursor: pointer;">&times;</button>
            `;
            
            // Add close button functionality
            document.getElementById('close-results').addEventListener('click', () => {
                document.body.removeChild(modalContainer);
            });
            
            // Create a fake analyzed image with markers
            setTimeout(() => {
                const canvas = document.getElementById('analyzed-image');
                if (canvas) {
                    const ctx = canvas.getContext('2d');
                    canvas.width = 300;
                    canvas.height = 400;
                    
                    // Draw a placeholder face
                    ctx.fillStyle = '#f0e0d0'; // skin tone
                    ctx.fillRect(0, 0, canvas.width, canvas.height);
                    
                    // Draw analysis markers
                    ctx.fillStyle = 'rgba(255, 107, 107, 0.3)';
                    ctx.beginPath();
                    ctx.ellipse(150, 100, 30, 40, 0, 0, Math.PI * 2);
                    ctx.fill();
                    
                    ctx.fillStyle = 'rgba(78, 205, 196, 0.3)';
                    ctx.beginPath();
                    ctx.ellipse(150, 180, 60, 30, 0, 0, Math.PI * 2);
                    ctx.fill();
                    
                    ctx.fillStyle = 'rgba(255, 230, 109, 0.3)';
                    ctx.beginPath();
                    ctx.ellipse(100, 220, 20, 20, 0, 0, Math.PI * 2);
                    ctx.fill();
                    
                    ctx.fillStyle = 'rgba(108, 92, 231, 0.3)';
                    ctx.beginPath();
                    ctx.ellipse(200, 220, 20, 20, 0, 0, Math.PI * 2);
                    ctx.fill();
                }
            }, 100);
        }
    }
    
    // Initialize Chatbot functionality
    function initChatbot() {
        // Create chatbot button
        const chatbotButton = document.createElement('button');
        chatbotButton.className = 'chatbot-button';
        chatbotButton.innerHTML = '<i class="fas fa-comments"></i>';
        chatbotButton.style.position = 'fixed';
        chatbotButton.style.bottom = '2rem';
        chatbotButton.style.right = '2rem';
        chatbotButton.style.width = '60px';
        chatbotButton.style.height = '60px';
        chatbotButton.style.borderRadius = '50%';
        chatbotButton.style.backgroundColor = 'var(--accent-color-3)';
        chatbotButton.style.color = 'white';
        chatbotButton.style.border = 'none';
        chatbotButton.style.fontSize = '1.5rem';
        chatbotButton.style.boxShadow = '0 4px 10px rgba(0, 0, 0, 0.2)';
        chatbotButton.style.cursor = 'pointer';
        chatbotButton.style.zIndex = '999';
        chatbotButton.style.display = 'flex';
        chatbotButton.style.alignItems = 'center';
        chatbotButton.style.justifyContent = 'center';
        chatbotButton.style.transition = 'all 0.3s ease';
        
        chatbotButton.addEventListener('mouseover', () => {
            chatbotButton.style.transform = 'scale(1.1)';
        });
        
        chatbotButton.addEventListener('mouseout', () => {
            chatbotButton.style.transform = 'scale(1)';
        });
        
        document.body.appendChild(chatbotButton);
        
        // Chatbot functionality
        chatbotButton.addEventListener('click', openChatbot);
        
        // Add event listener to AI Chatbot link in footer
        const chatbotLink = document.querySelector('a[href="#"]');
        if (chatbotLink && chatbotLink.textContent.includes('AI Chatbot')) {
            chatbotLink.addEventListener('click', function(e) {
                e.preventDefault();
                openChatbot();
            });
        }
    }
    
    function openChatbot() {
        // Create chatbot container
        let chatbotContainer = document.querySelector('.chatbot-container');
        
        if (chatbotContainer) {
            // Toggle visibility if already exists
            chatbotContainer.style.display = chatbotContainer.style.display === 'none' ? 'flex' : 'none';
            return;
        }
        
        chatbotContainer = document.createElement('div');
        chatbotContainer.className = 'chatbot-container';
        chatbotContainer.style.position = 'fixed';
        chatbotContainer.style.bottom = '5rem';
        chatbotContainer.style.right = '2rem';
        chatbotContainer.style.width = '350px';
        chatbotContainer.style.height = '500px';
        chatbotContainer.style.backgroundColor = 'white';
        chatbotContainer.style.borderRadius = '12px';
        chatbotContainer.style.boxShadow = '0 5px 25px rgba(0, 0, 0, 0.2)';
        chatbotContainer.style.display = 'flex';
        chatbotContainer.style.flexDirection = 'column';
        chatbotContainer.style.overflow = 'hidden';
        chatbotContainer.style.zIndex = '998';
        chatbotContainer.style.transition = 'all 0.3s ease';
        
        // Create chatbot header
        const chatbotHeader = document.createElement('div');
        chatbotHeader.className = 'chatbot-header';
        chatbotHeader.style.background = 'linear-gradient(135deg, var(--accent-color-3), var(--secondary-color))';
        chatbotHeader.style.color = 'white';
        chatbotHeader.style.padding = '1rem';
        chatbotHeader.style.display = 'flex';
        chatbotHeader.style.justifyContent = 'space-between';
        chatbotHeader.style.alignItems = 'center';
        chatbotHeader.style.borderRadius = '12px 12px 0 0';
        
        chatbotHeader.innerHTML = `
            <div style="display: flex; align-items: center;">
                <i class="fas fa-robot" style="margin-right: 0.5rem; font-size: 1.2rem;"></i>
                <h3>Skincare Assistant</h3>
            </div>
            <button class="close-chatbot" style="background: none; border: none; color: white; cursor: pointer; font-size: 1.2rem;">&times;</button>
        `;
        
        // Create chatbot messages container
        const chatbotMessages = document.createElement('div');
        chatbotMessages.className = 'chatbot-messages';
        chatbotMessages.style.flex = '1';
        chatbotMessages.style.padding = '1rem';
        chatbotMessages.style.overflowY = 'auto';
        chatbotMessages.style.display = 'flex';
        chatbotMessages.style.flexDirection = 'column';
        chatbotMessages.style.gap = '1rem';
        
        // Add welcome message
        const welcomeMessage = document.createElement('div');
        welcomeMessage.className = 'bot-message';
        welcomeMessage.style.backgroundColor = '#f0f0f0';
        welcomeMessage.style.padding = '0.8rem';
        welcomeMessage.style.borderRadius = '12px 12px 12px 0';
        welcomeMessage.style.maxWidth = '80%';
        welcomeMessage.style.alignSelf = 'flex-start';
        welcomeMessage.innerHTML = `
            <p style="margin: 0;">Hello! I'm your AI skincare assistant. How can I help you today?</p>
        `;
        
        const suggestionMessage = document.createElement('div');
        suggestionMessage.className = 'bot-message';
        suggestionMessage.style.backgroundColor = '#f0f0f0';
        suggestionMessage.style.padding = '0.8rem';
        suggestionMessage.style.borderRadius = '12px 12px 12px 0';
        suggestionMessage.style.maxWidth = '80%';
        suggestionMessage.style.alignSelf = 'flex-start';
        suggestionMessage.style.marginTop = '0.5rem';
        suggestionMessage.innerHTML = `
            <p style="margin: 0 0 0.5rem 0;">You can ask me about:</p>
            <div style="display: flex; flex-wrap: wrap; gap: 0.5rem;">
                <button class="suggestion-btn" style="background-color: var(--accent-color-3); color: white; border: none; border-radius: 16px; padding: 0.5rem 0.8rem; font-size: 0.8rem; cursor: pointer; transition: all 0.3s ease;">Acne treatment</button>
                <button class="suggestion-btn" style="background-color: var(--accent-color-2); color: white; border: none; border-radius: 16px; padding: 0.5rem 0.8rem; font-size: 0.8rem; cursor: pointer; transition: all 0.3s ease;">Dry skin tips</button>
                <button class="suggestion-btn" style="background-color: var(--accent-color-4); color: white; border: none; border-radius: 16px; padding: 0.5rem 0.8rem; font-size: 0.8rem; cursor: pointer; transition: all 0.3s ease;">Anti-aging routine</button>
            </div>
        `;
        
        chatbotMessages.appendChild(welcomeMessage);
        chatbotMessages.appendChild(suggestionMessage);
        
        // Create chatbot input
        const chatbotInput = document.createElement('div');
        chatbotInput.className = 'chatbot-input';
        chatbotInput.style.padding = '1rem';
        chatbotInput.style.borderTop = '1px solid #eee';
        chatbotInput.style.display = 'flex';
        chatbotInput.style.gap = '0.5rem';
        
        chatbotInput.innerHTML = `
            <input type="text" placeholder="Type your question here..." style="flex: 1; padding: 0.8rem; border: 1px solid #ddd; border-radius: 20px; outline: none;">
            <button class="send-message" style="background-color: var(--primary-color); color: white; border: none; border-radius: 50%; width: 40px; height: 40px; display: flex; align-items: center; justify-content: center; cursor: pointer;">
                <i class="fas fa-paper-plane"></i>
            </button>
        `;
        
        // Assemble chatbot
        chatbotContainer.appendChild(chatbotHeader);
        chatbotContainer.appendChild(chatbotMessages);
        chatbotContainer.appendChild(chatbotInput);
        document.body.appendChild(chatbotContainer);
        
        // Add event listeners
        const closeButton = chatbotContainer.querySelector('.close-chatbot');
        closeButton.addEventListener('click', () => {
            chatbotContainer.style.display = 'none';
        });
        
        const input = chatbotContainer.querySelector('input');
        const sendButton = chatbotContainer.querySelector('.send-message');
        
        function sendMessage() {
            const message = input.value.trim();
            if (message) {
                // Add user message
                const userMessage = document.createElement('div');
                userMessage.className = 'user-message';
                userMessage.style.backgroundColor = 'var(--primary-color)';
                userMessage.style.color = 'white';
                userMessage.style.padding = '0.8rem';
                userMessage.style.borderRadius = '12px 12px 0 12px';
                userMessage.style.maxWidth = '80%';
                userMessage.style.alignSelf = 'flex-end';
                userMessage.innerHTML = `
                    <p style="margin: 0;">${message}</p>
                `;
                
                chatbotMessages.appendChild(userMessage);
                
                // Clear input
                input.value = '';
                
                // Scroll to bottom
                chatbotMessages.scrollTop = chatbotMessages.scrollHeight;
                
                // Show typing indicator
                const typingIndicator = document.createElement('div');
                typingIndicator.className = 'typing-indicator';
                typingIndicator.style.backgroundColor = '#f0f0f0';
                typingIndicator.style.padding = '0.8rem';
                typingIndicator.style.borderRadius = '12px 12px 12px 0';
                typingIndicator.style.maxWidth = '80%';
                typingIndicator.style.alignSelf = 'flex-start';
                typingIndicator.style.display = 'flex';
                typingIndicator.style.gap = '0.3rem';
                typingIndicator.innerHTML = `
                    <span style="width: 8px; height: 8px; background-color: #888; border-radius: 50%; display: inline-block; animation: pulse 1s infinite;"></span>
                    <span style="width: 8px; height: 8px; background-color: #888; border-radius: 50%; display: inline-block; animation: pulse 1s infinite 0.2s;"></span>
                    <span style="width: 8px; height: 8px; background-color: #888; border-radius: 50%; display: inline-block; animation: pulse 1s infinite 0.4s;"></span>
                `;
                
                // Add typing animation
                const style = document.createElement('style');
                style.innerHTML = `
                    @keyframes pulse {
                        0% { transform: scale(1); }
                        50% { transform: scale(1.2); }
                        100% { transform: scale(1); }
                    }
                `;
                document.head.appendChild(style);
                
                chatbotMessages.appendChild(typingIndicator);
                chatbotMessages.scrollTop = chatbotMessages.scrollHeight;
                
                // Simulate AI response (would be replaced with actual API call)
                setTimeout(() => {
                    // Remove typing indicator
                    chatbotMessages.removeChild(typingIndicator);
                    
                    // Add bot response
                    const botResponse = document.createElement('div');
                    botResponse.className = 'bot-message';
                    botResponse.style.backgroundColor = '#f0f0f0';
                    botResponse.style.padding = '0.8rem';
                    botResponse.style.borderRadius = '12px 12px 12px 0';
                    botResponse.style.maxWidth = '80%';
                    botResponse.style.alignSelf = 'flex-start';
                    
                    // Generate response based on user message
                    let responseText = '';
                    const lowerMessage = message.toLowerCase();
                    
                    if (lowerMessage.includes('acne') || lowerMessage.includes('pimple')) {
                        responseText = `For acne treatment, I recommend a gentle cleanser with salicylic acid, followed by a non-comedogenic moisturizer. Avoid harsh scrubs and use spot treatments with benzoyl peroxide for active breakouts. Remember to change your pillowcase regularly and avoid touching your face.`;
                    } else if (lowerMessage.includes('dry skin') || lowerMessage.includes('flaky')) {
                        responseText = `For dry skin, focus on hydration! Use a creamy cleanser, apply hyaluronic acid serum on damp skin, and seal with a rich moisturizer. Consider adding facial oils at night and using a humidifier in your room. Limit hot showers as they can strip natural oils from your skin.`;
                    } else if (lowerMessage.includes('aging') || lowerMessage.includes('wrinkle')) {
                        responseText = `For anti-aging, incorporate retinol in your nighttime routine (start slowly), use vitamin C serum in the morning, and never skip sunscreen! Peptides and niacinamide are also excellent ingredients to look for. Stay hydrated and consider adding collagen supplements to your diet.`;
                    } else if (lowerMessage.includes('routine') || lowerMessage.includes('steps')) {
                        responseText = `A basic skincare routine should include: 1) Cleanser 2) Toner (optional) 3) Treatment serums 4) Moisturizer 5) Sunscreen (morning only). In the evening, add makeup removal before cleansing if needed. Adjust based on your specific skin concerns!`;
                    } else if (lowerMessage.includes('sunscreen') || lowerMessage.includes('spf')) {
                        responseText = `Sunscreen is essential! Use SPF 30+ daily, even on cloudy days or when indoors. Reapply every 2 hours when outdoors. Look for broad-spectrum protection against both UVA and UVB rays. For acne-prone skin, try oil-free or gel formulations.`;
                    } else if (lowerMessage.includes('hello') || lowerMessage.includes('hi') || lowerMessage.includes('hey')) {
                        responseText = `Hi there! How can I help with your skincare questions today?`;
                    } else {
                        responseText = `Thanks for your question! For more detailed and personalized advice on this topic, I recommend taking our skin quiz or upgrading to our premium plan for unlimited AI skincare consultations.`;
                    }
                    
                    botResponse.innerHTML = `<p style="margin: 0;">${responseText}</p>`;
                    chatbotMessages.appendChild(botResponse);
                    
                    // Scroll to bottom
                    chatbotMessages.scrollTop = chatbotMessages.scrollHeight;
                }, 1500);
            }
        }
        
        // Send message on button click
        sendButton.addEventListener('click', sendMessage);
        
        // Send message on Enter key
        input.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                sendMessage();
            }
        });
        
        // Handle suggestion buttons
        const suggestionButtons = chatbotContainer.querySelectorAll('.suggestion-btn');
        suggestionButtons.forEach(button => {
            button.addEventListener('click', () => {
                input.value = button.textContent;
                sendMessage();
            });
        });
    }
});