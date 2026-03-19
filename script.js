// JavaScript Interactivity Assignment
// Wearable Biosensors Website

// Wait for the DOM to fully load before running any code
document.addEventListener('DOMContentLoaded', function() {
    console.log('✅ Wearable Biosensors website loaded successfully!');
    
    // =============================================
    // LEVEL 1 - Fundamental Interactivity
    // =============================================
    
    // 1. BUTTON INTERACTION
    addInteractiveButtons();
    
    // 2. DYNAMIC TEXT UPDATE
    updateDynamicText();
    
    // =============================================
    // LEVEL 2 - Intermediate Interactivity
    // =============================================
    
    // 4. DARK/LIGHT MODE TOGGLE
    setupThemeToggle();
    
    // 5. INTERACTIVE NAVIGATION MENU (Hamburger menu for mobile)
    setupHamburgerMenu();
    
    // 6. FORM HANDLING (on contact page)
    setupFormHandling();
    
    console.log('✅ All JavaScript features initialized successfully!');
});

// =============================================
// 1. BUTTON INTERACTION FUNCTION
// =============================================
function addInteractiveButtons() {
    console.log('Setting up interactive buttons...');
    
    // Add button to Home page
    if (document.querySelector('.hero')) {
        const heroSection = document.querySelector('.hero .left');
        
        if (heroSection) {
            // Create info button
            const infoButton = document.createElement('button');
            infoButton.textContent = '📊 View Sensor Data';
            infoButton.className = 'btn interactive-btn';
            infoButton.id = 'sensorDataBtn';
            infoButton.style.marginTop = '15px';
            infoButton.style.padding = '12px 24px';
            infoButton.style.backgroundColor = '#003366';
            infoButton.style.color = 'white';
            infoButton.style.border = 'none';
            infoButton.style.borderRadius = '6px';
            infoButton.style.cursor = 'pointer';
            infoButton.style.fontWeight = 'bold';
            infoButton.style.transition = 'all 0.3s ease';
            
            // Add hover effect
            infoButton.addEventListener('mouseover', function() {
                this.style.backgroundColor = '#005f99';
                this.style.transform = 'scale(1.05)';
            });
            
            infoButton.addEventListener('mouseout', function() {
                this.style.backgroundColor = '#003366';
                this.style.transform = 'scale(1)';
            });
            
            heroSection.appendChild(infoButton);
            
            // Add click event
            infoButton.addEventListener('click', function() {
                console.log('📊 Sensor data button clicked on home page');
                
                // Create or show sensor data display
                let sensorDisplay = document.getElementById('sensorDisplay');
                
                if (!sensorDisplay) {
                    sensorDisplay = document.createElement('div');
                    sensorDisplay.id = 'sensorDisplay';
                    sensorDisplay.className = 'sensor-display';
                    sensorDisplay.style.backgroundColor = '#e3f2fd';
                    sensorDisplay.style.padding = '20px';
                    sensorDisplay.style.marginTop = '20px';
                    sensorDisplay.style.borderRadius = '10px';
                    sensorDisplay.style.border = '2px solid #003366';
                    sensorDisplay.style.animation = 'slideDown 0.5s ease';
                    heroSection.appendChild(sensorDisplay);
                }
                
                // Generate random sensor data (simulated)
                const heartRate = Math.floor(Math.random() * (85 - 60) + 60);
                const temperature = (36.5 + Math.random() * 1.5).toFixed(1);
                const oxygenLevel = Math.floor(Math.random() * (99 - 95) + 95);
                
                // Update display (visible change)
                sensorDisplay.innerHTML = `
                    <h3 style="color: #003366; margin-top: 0;">📈 Real-Time Sensor Data</h3>
                    <div style="display: grid; grid-template-columns: repeat(3, 1fr); gap: 10px;">
                        <div style="background: white; padding: 15px; border-radius: 8px; text-align: center;">
                            <div style="font-size: 24px;">❤️</div>
                            <div style="font-weight: bold;">${heartRate} bpm</div>
                            <div style="font-size: 12px; color: #666;">Heart Rate</div>
                        </div>
                        <div style="background: white; padding: 15px; border-radius: 8px; text-align: center;">
                            <div style="font-size: 24px;">🌡️</div>
                            <div style="font-weight: bold;">${temperature}°C</div>
                            <div style="font-size: 12px; color: #666;">Temperature</div>
                        </div>
                        <div style="background: white; padding: 15px; border-radius: 8px; text-align: center;">
                            <div style="font-size: 24px;">🫁</div>
                            <div style="font-weight: bold;">${oxygenLevel}%</div>
                            <div style="font-size: 12px; color: #666;">Oxygen Level</div>
                        </div>
                    </div>
                    <p style="font-size: 12px; color: #666; margin-top: 15px;">⚠️ Simulated data for demonstration</p>
                `;
                
                // Change button text
                this.textContent = '✅ Data Updated!';
                
                // Reset button text after 3 seconds
                setTimeout(() => {
                    this.textContent = '📊 View Sensor Data';
                }, 3000);
            });
        }
    }
    
    // Add button to About page
    if (document.querySelector('.info-table')) {
        const aboutContent = document.querySelector('.content');
        
        if (aboutContent) {
            const teamButton = document.createElement('button');
            teamButton.textContent = '👥 Meet the Team';
            teamButton.className = 'btn team-btn';
            teamButton.id = 'teamBtn';
            teamButton.style.margin = '20px 0';
            teamButton.style.padding = '10px 20px';
            teamButton.style.backgroundColor = '#005f99';
            teamButton.style.color = 'white';
            teamButton.style.border = 'none';
            teamButton.style.borderRadius = '6px';
            teamButton.style.cursor = 'pointer';
            
            aboutContent.appendChild(teamButton);
            
            teamButton.addEventListener('click', function() {
                console.log('👥 Team button clicked on about page');
                
                // Toggle team details
                let teamDetails = document.getElementById('teamDetails');
                
                if (!teamDetails) {
                    teamDetails = document.createElement('div');
                    teamDetails.id = 'teamDetails';
                    teamDetails.className = 'team-details';
                    teamDetails.style.marginTop = '15px';
                    teamDetails.style.padding = '15px';
                    teamDetails.style.backgroundColor = '#f0f8ff';
                    teamDetails.style.borderRadius = '8px';
                    teamDetails.style.borderLeft = '4px solid #003366';
                    aboutContent.appendChild(teamDetails);
                }
                
                // Toggle visibility
                if (teamDetails.style.display === 'none') {
                    teamDetails.style.display = 'block';
                    teamDetails.innerHTML = `
                        <h4 style="color: #003366; margin-top: 0;">Research Team Expertise</h4>
                        <ul style="margin: 0; padding-left: 20px;">
                            <li><strong>Dr. Melie Mashie</strong> - Clinical trials & medical validation</li>
                            <li><strong>Engineer Juliana Hwede</strong> - Hardware design & prototyping</li>
                            <li><strong>Prof. Sage Mangwend</strong> - Physiological response analysis</li>
                        </ul>
                        <p style="margin-top: 10px; font-style: italic;">Combining medical expertise with engineering innovation.</p>
                    `;
                    this.textContent = '👥 Hide Team Details';
                } else {
                    teamDetails.style.display = 'none';
                    this.textContent = '👥 Meet the Team';
                }
            });
        }
    }
}

// =============================================
// 2. DYNAMIC TEXT UPDATE FUNCTION
// =============================================
function updateDynamicText() {
    console.log('Updating dynamic text...');
    
    // Update based on time of day
    const hours = new Date().getHours();
    let timeGreeting = '';
    let healthTip = '';
    
    if (hours < 12) {
        timeGreeting = 'Good Morning';
        healthTip = 'Start your day with 15 minutes of sunlight for vitamin D!';
    } else if (hours < 18) {
        timeGreeting = 'Good Afternoon';
        healthTip = 'Stay hydrated - your body performs better with adequate water intake.';
    } else {
        timeGreeting = 'Good Evening';
        healthTip = 'Limit screen time before bed for better sleep quality.';
    }
    
    // Update hero section on home page
    const heroTitle = document.querySelector('.hero h1');
    if (heroTitle) {
        heroTitle.innerHTML = `${timeGreeting}!<br>Wearable Biosensors`;
        console.log(`Dynamic greeting updated: ${timeGreeting}`);
    }
    
    // Add health tip to home page
    const heroSection = document.querySelector('.hero .left');
    if (heroSection && !document.getElementById('healthTip')) {
        const tipElement = document.createElement('div');
        tipElement.id = 'healthTip';
        tipElement.style.marginTop = '15px';
        tipElement.style.padding = '12px';
        tipElement.style.backgroundColor = '#d4edda';
        tipElement.style.borderRadius = '6px';
        tipElement.style.border = '1px solid #c3e6cb';
        tipElement.style.color = '#155724';
        tipElement.innerHTML = `💡 <strong>Health Tip:</strong> ${healthTip}`;
        heroSection.appendChild(tipElement);
    }
    
    // Update footer with visit count
    updateVisitCount();
}

// Helper function for visit count
function updateVisitCount() {
    let visitCount = localStorage.getItem('biosensorVisitCount');
    
    if (visitCount === null) {
        visitCount = 1;
    } else {
        visitCount = parseInt(visitCount) + 1;
    }
    
    localStorage.setItem('biosensorVisitCount', visitCount);
    
    const footer = document.querySelector('.footer p');
    if (footer) {
        footer.innerHTML += ` | Visit #${visitCount}`;
        console.log(`This is visit number ${visitCount}`);
    }
}

// =============================================
// 4. DARK/LIGHT MODE TOGGLE
// =============================================
function setupThemeToggle() {
    console.log('Setting up dark/light mode toggle...');
    
    const navbar = document.querySelector('.navbar');
    if (!navbar) return;
    
    // Create theme toggle button
    const toggleButton = document.createElement('button');
    toggleButton.id = 'themeToggle';
    toggleButton.textContent = '🌙 Dark Mode';
    toggleButton.style.marginLeft = '15px';
    toggleButton.style.padding = '8px 15px';
    toggleButton.style.borderRadius = '20px';
    toggleButton.style.border = 'none';
    toggleButton.style.cursor = 'pointer';
    toggleButton.style.backgroundColor = 'rgba(255,255,255,0.2)';
    toggleButton.style.color = 'white';
    toggleButton.style.fontWeight = 'bold';
    toggleButton.style.transition = 'all 0.3s ease';
    
    navbar.appendChild(toggleButton);
    
    // Check for saved theme preference
    const savedTheme = localStorage.getItem('biosensorTheme');
    if (savedTheme === 'dark') {
        document.body.classList.add('dark-mode');
        toggleButton.textContent = '☀️ Light Mode';
        toggleButton.style.backgroundColor = 'rgba(0,0,0,0.3)';
    }
    
    // Add click event
    toggleButton.addEventListener('click', function() {
        console.log('Theme toggle clicked');
        
        // Toggle dark mode
        document.body.classList.toggle('dark-mode');
        
        // Update button text and save preference
        if (document.body.classList.contains('dark-mode')) {
            this.textContent = '☀️ Light Mode';
            this.style.backgroundColor = 'rgba(0,0,0,0.3)';
            localStorage.setItem('biosensorTheme', 'dark');
            console.log('Switched to dark mode');
        } else {
            this.textContent = '🌙 Dark Mode';
            this.style.backgroundColor = 'rgba(255,255,255,0.2)';
            localStorage.setItem('biosensorTheme', 'light');
            console.log('Switched to light mode');
        }
    });
}

// =============================================
// 5. INTERACTIVE NAVIGATION MENU (Hamburger)
// =============================================
function setupHamburgerMenu() {
    console.log('Setting up hamburger menu...');
    
    const navbar = document.querySelector('.navbar');
    const navLinks = document.querySelector('.nav-links');
    
    if (!navbar || !navLinks) return;
    
    // Create hamburger button
    const hamburgerBtn = document.createElement('div');
    hamburgerBtn.className = 'hamburger-menu';
    hamburgerBtn.innerHTML = '☰';
    hamburgerBtn.style.fontSize = '30px';
    hamburgerBtn.style.cursor = 'pointer';
    hamburgerBtn.style.display = 'none';
    hamburgerBtn.style.color = 'white';
    hamburgerBtn.style.padding = '5px 10px';
    
    navbar.appendChild(hamburgerBtn);
    
    // Add CSS for mobile menu
    addMobileStyles();
    
    // Function to check screen size
    function checkScreenSize() {
        if (window.innerWidth <= 900) { // Matches your media query breakpoint
            hamburgerBtn.style.display = 'block';
            if (!navLinks.classList.contains('mobile-show')) {
                navLinks.style.display = 'none';
            }
        } else {
            hamburgerBtn.style.display = 'none';
            navLinks.style.display = 'flex';
            navLinks.classList.remove('mobile-show');
        }
    }
    
    // Initial check
    checkScreenSize();
    
    // Add resize listener
    window.addEventListener('resize', function() {
        checkScreenSize();
        console.log('Window resized to:', window.innerWidth, 'px');
    });
    
    // Toggle menu on hamburger click
    hamburgerBtn.addEventListener('click', function() {
        if (navLinks.style.display === 'none' || navLinks.style.display === '') {
            navLinks.style.display = 'flex';
            navLinks.style.flexDirection = 'column';
            navLinks.style.position = 'absolute';
            navLinks.style.top = '60px';
            navLinks.style.left = '0';
            navLinks.style.width = '100%';
            navLinks.style.backgroundColor = '#003366';
            navLinks.style.padding = '20px';
            navLinks.style.boxShadow = '0 4px 10px rgba(0,0,0,0.2)';
            navLinks.style.zIndex = '1000';
            navLinks.classList.add('mobile-show');
            hamburgerBtn.innerHTML = '✕';
            console.log('Menu opened');
        } else {
            navLinks.style.display = 'none';
            hamburgerBtn.innerHTML = '☰';
            navLinks.classList.remove('mobile-show');
            console.log('Menu closed');
        }
    });
}

// Helper function to add mobile styles
function addMobileStyles() {
    const style = document.createElement('style');
    style.textContent = `
        @media screen and (max-width: 900px) {
            .nav-links {
                display: none;
            }
            .nav-links.mobile-show li {
                margin: 10px 0;
            }
        }
        
        @keyframes slideDown {
            from {
                opacity: 0;
                transform: translateY(-20px);
            }
            to {
                opacity: 1;
                transform: translateY(0);
            }
        }
        
        /* Dark mode styles */
        .dark-mode {
            background-color: #121212 !important;
            color: #f0f0f0 !important;
        }
        
        .dark-mode .navbar {
            background: linear-gradient(90deg, #1a1a2e, #16213e) !important;
        }
        
        .dark-mode .content,
        .dark-mode .card {
            background-color: #1e1e1e !important;
            color: #f0f0f0 !important;
            border-color: #333 !important;
        }
        
        .dark-mode .section-title {
            color: #bb86fc !important;
        }
        
        .dark-mode .info-table th {
            color: #bb86fc !important;
        }
        
        .dark-mode .info-table td {
            border-bottom-color: #333 !important;
        }
        
        .dark-mode .footer {
            background-color: #1a1a2e !important;
        }
        
        body {
            transition: background-color 0.3s ease, color 0.3s ease;
        }
        
        .interactive-btn, .team-btn {
            transition: all 0.3s ease;
        }
    `;
    document.head.appendChild(style);
}

// =============================================
// 6. FORM HANDLING FUNCTION
// =============================================
function setupFormHandling() {
    console.log('Setting up form handling...');
    
    // Check if we're on contact page - look for contact information
    if (document.querySelector('.info-table') && window.location.href.includes('contact')) {
        
        // Create a contact form since your contact page doesn't have one
        createContactForm();
    }
}

// Create a contact form for the contact page
function createContactForm() {
    const contactSection = document.querySelector('.container');
    if (!contactSection) return;
    
    // Create form container
    const formContainer = document.createElement('div');
    formContainer.className = 'content';
    formContainer.id = 'contactFormContainer';
    formContainer.style.marginTop = '30px';
    
    formContainer.innerHTML = `
        <h2 class="section-title">📬 Send Us a Message</h2>
        <form id="contactForm">
            <div style="margin-bottom: 15px;">
                <label for="name" style="display: block; margin-bottom: 5px; font-weight: bold;">Full Name:</label>
                <input type="text" id="name" name="name" style="width: 100%; padding: 10px; border: 2px solid #ddd; border-radius: 5px;" placeholder="Enter your full name">
            </div>
            
            <div style="margin-bottom: 15px;">
                <label for="email" style="display: block; margin-bottom: 5px; font-weight: bold;">Email Address:</label>
                <input type="email" id="email" name="email" style="width: 100%; padding: 10px; border: 2px solid #ddd; border-radius: 5px;" placeholder="Enter your email">
            </div>
            
            <div style="margin-bottom: 15px;">
                <label for="subject" style="display: block; margin-bottom: 5px; font-weight: bold;">Subject:</label>
                <select id="subject" name="subject" style="width: 100%; padding: 10px; border: 2px solid #ddd; border-radius: 5px;">
                    <option value="">Select a subject</option>
                    <option value="general">General Inquiry</option>
                    <option value="research">Research Collaboration</option>
                    <option value="clinical">Clinical Trial Participation</option>
                    <option value="technical">Technical Support</option>
                </select>
            </div>
            
            <div style="margin-bottom: 15px;">
                <label for="message" style="display: block; margin-bottom: 5px; font-weight: bold;">Message:</label>
                <textarea id="message" name="message" rows="5" style="width: 100%; padding: 10px; border: 2px solid #ddd; border-radius: 5px;" placeholder="Type your message here..."></textarea>
            </div>
            
            <button type="submit" style="background-color: #003366; color: white; padding: 12px 30px; border: none; border-radius: 5px; cursor: pointer; font-weight: bold; font-size: 16px; transition: background-color 0.3s;">Send Message</button>
        </form>
    `;
    
    contactSection.appendChild(formContainer);
    
    // Get the form
    const form = document.getElementById('contactForm');
    
    // Add submit event listener
    form.addEventListener('submit', function(event) {
        // Prevent page refresh
        event.preventDefault();
        console.log('📝 Contact form submitted');
        
        // Get form values
        const name = document.getElementById('name').value.trim();
        const email = document.getElementById('email').value.trim();
        const subject = document.getElementById('subject').value;
        const message = document.getElementById('message').value.trim();
        
        console.log('Form data:', { name, email, subject, message });
        
        // Validate inputs
        if (name === '') {
            showFormMessage('Please enter your name', 'error');
            return;
        }
        
        if (name.length < 2) {
            showFormMessage('Name must be at least 2 characters', 'error');
            return;
        }
        
        if (email === '') {
            showFormMessage('Please enter your email', 'error');
            return;
        }
        
        // Email validation
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            showFormMessage('Please enter a valid email address', 'error');
            return;
        }
        
        if (subject === '') {
            showFormMessage('Please select a subject', 'error');
            return;
        }
        
        if (message === '') {
            showFormMessage('Please enter your message', 'error');
            return;
        }
        
        if (message.length < 10) {
            showFormMessage('Message must be at least 10 characters long', 'error');
            return;
        }
        
        // If all validation passes
        console.log('✅ Form validation passed');
        
        // Show success message
        showFormMessage('Thank you for contacting us! We\'ll respond within 24-48 hours.', 'success');
        
        // Clear form
        form.reset();
    });
}

// Helper function to show form messages
function showFormMessage(message, type) {
    // Remove any existing message
    const existingMessage = document.querySelector('.form-message');
    if (existingMessage) {
        existingMessage.remove();
    }
    
    // Create message element
    const messageDiv = document.createElement('div');
    messageDiv.className = 'form-message';
    messageDiv.style.padding = '15px';
    messageDiv.style.marginTop = '15px';
    messageDiv.style.borderRadius = '5px';
    messageDiv.style.animation = 'slideDown 0.3s ease';
    
    if (type === 'error') {
        messageDiv.style.backgroundColor = '#f8d7da';
        messageDiv.style.color = '#721c24';
        messageDiv.style.border = '1px solid #f5c6cb';
        messageDiv.innerHTML = '❌ ' + message;
    } else {
        messageDiv.style.backgroundColor = '#d4edda';
        messageDiv.style.color = '#155724';
        messageDiv.style.border = '1px solid #c3e6cb';
        messageDiv.innerHTML = '✅ ' + message;
    }
    
    // Insert after form
    const form = document.getElementById('contactForm');
    form.parentNode.insertBefore(messageDiv, form.nextSibling);
    
    // Auto-remove success message after 5 seconds
    if (type === 'success') {
        setTimeout(() => {
            if (messageDiv.parentNode) {
                messageDiv.remove();
            }
        }, 5000);
    }
}