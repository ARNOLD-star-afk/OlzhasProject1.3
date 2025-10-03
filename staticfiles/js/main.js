// Enhanced JavaScript with modern animations and interactions
document.addEventListener('DOMContentLoaded', function() {
    // Initialize all components
    initMobileMenu();
    initContactWidget();
    initAlerts();
    initSmoothScrolling();
    initJobSearch();
    initAIChat();
    initFormValidation();
    initAnimations();
    initParticles();
});

// Mobile Menu with smooth animations
function initMobileMenu() {
    const mobileMenuBtn = document.getElementById('mobile-menu-btn');
    const mobileMenu = document.getElementById('mobile-menu');
    
    if (mobileMenuBtn && mobileMenu) {
        mobileMenuBtn.addEventListener('click', function() {
            const isOpen = !mobileMenu.classList.contains('hidden');
            
            if (isOpen) {
                // Close menu
                mobileMenu.style.maxHeight = '0px';
                mobileMenu.style.opacity = '0';
                setTimeout(() => {
                    mobileMenu.classList.add('hidden');
                }, 300);
            } else {
                // Open menu
                mobileMenu.classList.remove('hidden');
                mobileMenu.style.maxHeight = '500px';
                mobileMenu.style.opacity = '1';
            }
            
            // Toggle icon
            const icon = mobileMenuBtn.querySelector('i');
            icon.classList.toggle('fa-bars');
            icon.classList.toggle('fa-times');
            
            // Add rotation animation
            mobileMenuBtn.style.transform = isOpen ? 'rotate(0deg)' : 'rotate(180deg)';
        });
    }
}

// Enhanced Contact Widget
function initContactWidget() {
    const contactBtn = document.getElementById('contact-btn');
    const contactOptions = document.getElementById('contact-options');
    
    if (contactBtn && contactOptions) {
        let isOpen = false;
        
        contactBtn.addEventListener('click', function() {
            isOpen = !isOpen;
            
            if (isOpen) {
                contactOptions.classList.remove('hidden');
                contactOptions.style.transform = 'translateY(0)';
                contactOptions.style.opacity = '1';
                
                // Animate each option
                const options = contactOptions.querySelectorAll('.contact-circle');
                options.forEach((option, index) => {
                    setTimeout(() => {
                        option.style.transform = 'scale(1) translateY(0)';
                        option.style.opacity = '1';
                    }, index * 100);
                });
            } else {
                contactOptions.style.transform = 'translateY(20px)';
                contactOptions.style.opacity = '0';
                setTimeout(() => {
                    contactOptions.classList.add('hidden');
                }, 300);
            }
            
            // Update main button
            const icon = contactBtn.querySelector('i');
            icon.classList.toggle('fa-comments');
            icon.classList.toggle('fa-times');
            contactBtn.style.transform = isOpen ? 'rotate(45deg)' : 'rotate(0deg)';
        });
        
        // Close on outside click
        document.addEventListener('click', function(e) {
            if (!contactBtn.contains(e.target) && !contactOptions.contains(e.target) && isOpen) {
                contactBtn.click();
            }
        });
    }
}

// Enhanced Alert System
function initAlerts() {
    const alerts = document.querySelectorAll('.alert');
    alerts.forEach(alert => {
        // Add close functionality
        const closeBtn = alert.querySelector('button');
        if (closeBtn) {
            closeBtn.addEventListener('click', () => closeAlert(alert));
        }
        
        // Auto-hide after 6 seconds
        setTimeout(() => closeAlert(alert), 6000);
    });
}

function closeAlert(alert) {
    alert.style.transform = 'translateX(100%) scale(0.8)';
    alert.style.opacity = '0';
    setTimeout(() => alert.remove(), 300);
}

function showAlert(message, type = 'info') {
    const alertDiv = document.createElement('div');
    alertDiv.className = `alert alert-${type} animate-slide-in fixed top-24 right-6 z-50 max-w-sm`;
    alertDiv.innerHTML = `
        <div class="flex items-center justify-between">
            <span>${message}</span>
            <button onclick="closeAlert(this.parentElement.parentElement)" class="ml-3 text-lg hover:scale-110 transition-transform">
                <i class="fas fa-times"></i>
            </button>
        </div>
    `;
    document.body.appendChild(alertDiv);
    
    setTimeout(() => closeAlert(alertDiv), 6000);
}

// Smooth Scrolling
function initSmoothScrolling() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
}

// Enhanced Job Search
function initJobSearch() {
    const searchForm = document.getElementById('job-search-form');
    if (searchForm) {
        const inputs = searchForm.querySelectorAll('input, select');
        
        // Add real-time search suggestions (placeholder)
        inputs.forEach(input => {
            input.addEventListener('input', debounce(function() {
                // Add search suggestions logic here
                console.log('Search updated:', input.value);
            }, 300));
        });
        
        // Enhanced form submission
        searchForm.addEventListener('submit', function(e) {
            const keywords = searchForm.querySelector('[name="keywords"]').value;
            if (!keywords.trim()) {
                e.preventDefault();
                showAlert('Please enter job keywords to search', 'warning');
                return;
            }
            
            // Add loading state
            const submitBtn = searchForm.querySelector('button[type="submit"]');
            const originalText = submitBtn.innerHTML;
            submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin mr-2"></i>Searching...';
            submitBtn.disabled = true;
            
            // Reset after delay (form will submit)
            setTimeout(() => {
                submitBtn.innerHTML = originalText;
                submitBtn.disabled = false;
            }, 2000);
        });
    }
}

// Enhanced AI Chat
function initAIChat() {
    const chatForm = document.getElementById('chat-form');
    const chatMessages = document.getElementById('chat-messages');
    const chatInput = document.getElementById('chat-input');
    
    if (chatForm && chatMessages && chatInput) {
        chatForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const message = chatInput.value.trim();
            if (!message) return;

            // Add user message with animation
            addChatMessage(message, 'user');
            chatInput.value = '';

            // Show enhanced typing indicator
            showTypingIndicator();

            // Simulate AI response with realistic delay
            const delay = Math.random() * 2000 + 1000; // 1-3 seconds
            setTimeout(() => {
                hideTypingIndicator();
                const response = generateEnhancedAIResponse(message);
                addChatMessage(response, 'ai');
            }, delay);
        });

        // Auto-resize input
        chatInput.addEventListener('input', function() {
            this.style.height = 'auto';
            this.style.height = this.scrollHeight + 'px';
        });
    }
}

function addChatMessage(content, type) {
    const chatMessages = document.getElementById('chat-messages');
    const messageDiv = document.createElement('div');
    messageDiv.className = `flex items-start space-x-3 mb-4 ${type === 'user' ? 'flex-row-reverse space-x-reverse' : ''}`;
    
    const avatar = type === 'user' 
        ? '<div class="w-8 h-8 rounded-full bg-gradient-to-r from-purple-500 to-orange-500 flex items-center justify-center"><i class="fas fa-user text-white text-sm"></i></div>'
        : '<div class="w-8 h-8 rounded-full bg-gradient-to-r from-green-500 to-blue-500 flex items-center justify-center"><i class="fas fa-robot text-white text-sm"></i></div>';
    
    messageDiv.innerHTML = `
        ${avatar}
        <div class="chat-message chat-message-${type} animate-fade-in">
            ${content}
        </div>
    `;
    
    chatMessages.appendChild(messageDiv);
    chatMessages.scrollTop = chatMessages.scrollHeight;
}

function showTypingIndicator() {
    const chatMessages = document.getElementById('chat-messages');
    const typingDiv = document.createElement('div');
    typingDiv.id = 'typing-indicator';
    typingDiv.className = 'flex items-start space-x-3 mb-4';
    typingDiv.innerHTML = `
        <div class="w-8 h-8 rounded-full bg-gradient-to-r from-green-500 to-blue-500 flex items-center justify-center">
            <i class="fas fa-robot text-white text-sm"></i>
        </div>
        <div class="bg-white/10 backdrop-blur-xl rounded-2xl px-4 py-3 border border-white/10">
            <div class="typing-indicator">
                <div class="typing-dot"></div>
                <div class="typing-dot"></div>
                <div class="typing-dot"></div>
            </div>
        </div>
    `;
    chatMessages.appendChild(typingDiv);
    chatMessages.scrollTop = chatMessages.scrollHeight;
}

function hideTypingIndicator() {
    const typingIndicator = document.getElementById('typing-indicator');
    if (typingIndicator) {
        typingIndicator.style.opacity = '0';
        typingIndicator.style.transform = 'translateY(-10px)';
        setTimeout(() => typingIndicator.remove(), 300);
    }
}

function generateEnhancedAIResponse(userInput) {
    const input = userInput.toLowerCase();
    
    const responses = {
        resume: `🚀 <strong>Resume Optimization Tips:</strong><br><br>
        • <strong>Use Action Verbs:</strong> Start bullet points with words like "Led," "Developed," "Increased"<br>
        • <strong>Quantify Results:</strong> Include numbers, percentages, and metrics<br>
        • <strong>Tailor Keywords:</strong> Match job description requirements<br>
        • <strong>Clean Format:</strong> Use consistent fonts and spacing<br>
        • <strong>ATS-Friendly:</strong> Avoid complex graphics and tables<br><br>
        Would you like me to review a specific section? 📄`,
        
        interview: `🎯 <strong>Interview Success Strategy:</strong><br><br>
        • <strong>STAR Method:</strong> Structure answers with Situation, Task, Action, Result<br>
        • <strong>Research Deep:</strong> Know the company's mission, values, and recent news<br>
        • <strong>Prepare Questions:</strong> Ask about team dynamics, growth opportunities<br>
        • <strong>Practice Out Loud:</strong> Record yourself answering common questions<br>
        • <strong>Follow Up:</strong> Send a thank-you email within 24 hours<br><br>
        What type of interview are you preparing for? 🤝`,
        
        job: `💼 <strong>Job Search Strategy:</strong><br><br>
        Let me help you find the perfect opportunity! Please share:<br><br>
        • <strong>Target Role:</strong> What position interests you?<br>
        • <strong>Key Skills:</strong> Your strongest technical/soft skills<br>
        • <strong>Location Preference:</strong> Remote, hybrid, or specific cities<br>
        • <strong>Salary Range:</strong> Your expected compensation<br>
        • <strong>Industry Focus:</strong> Preferred sectors or company types<br><br>
        I'll provide personalized job recommendations! 🎯`,
        
        skills: `📚 <strong>In-Demand Skills by Industry:</strong><br><br>
        <strong>🔧 Technology:</strong> React, Python, AWS, Machine Learning, DevOps<br>
        <strong>📈 Marketing:</strong> Digital Analytics, SEO/SEM, Content Strategy, Marketing Automation<br>
        <strong>💼 Business:</strong> Project Management, Data Analysis, Agile, Leadership<br>
        <strong>🎨 Design:</strong> UI/UX, Figma, User Research, Prototyping<br>
        <strong>📊 Data:</strong> SQL, Tableau, Python, Statistics, Machine Learning<br><br>
        Which field interests you most? I can suggest specific learning paths! 🚀`,
        
        salary: `💰 <strong>Salary Negotiation Guide:</strong><br><br>
        • <strong>Research Market Rates:</strong> Use Glassdoor, PayScale, LinkedIn Salary Insights<br>
        • <strong>Know Your Value:</strong> List achievements and unique skills<br>
        • <strong>Consider Total Package:</strong> Benefits, equity, PTO, remote work<br>
        • <strong>Practice Your Pitch:</strong> Prepare 2-3 key talking points<br>
        • <strong>Be Professional:</strong> Express enthusiasm while negotiating<br><br>
        What's your target role and experience level? 📈`
    };
    
    for (const [key, response] of Object.entries(responses)) {
        if (input.includes(key)) {
            return response;
        }
    }
    
    return `🤖 <strong>I'm here to help with your career!</strong><br><br>
    I can assist you with:<br><br>
    • <strong>📄 Resume & Cover Letters:</strong> Optimization and feedback<br>
    • <strong>🎯 Job Search:</strong> Strategy and personalized recommendations<br>
    • <strong>🤝 Interview Prep:</strong> Practice questions and techniques<br>
    • <strong>📚 Skill Development:</strong> Learning paths and certifications<br>
    • <strong>💰 Salary Negotiation:</strong> Market research and tactics<br><br>
    What would you like to work on today? 🚀`;
}

// Enhanced Form Validation
function initFormValidation() {
    const forms = document.querySelectorAll('form');
    forms.forEach(form => {
        const inputs = form.querySelectorAll('input[required], select[required], textarea[required]');
        
        inputs.forEach(input => {
            input.addEventListener('blur', () => validateField(input));
            input.addEventListener('input', () => clearFieldError(input));
        });
        
        form.addEventListener('submit', function(e) {
            let isValid = true;
            inputs.forEach(input => {
                if (!validateField(input)) {
                    isValid = false;
                }
            });
            
            if (!isValid) {
                e.preventDefault();
                showAlert('Please fix the errors in the form', 'error');
            }
        });
    });
}

function validateField(field) {
    const value = field.value.trim();
    let isValid = true;
    let message = '';
    
    if (field.hasAttribute('required') && !value) {
        isValid = false;
        message = 'This field is required';
    } else if (field.type === 'email' && value && !isValidEmail(value)) {
        isValid = false;
        message = 'Please enter a valid email address';
    }
    
    if (!isValid) {
        showFieldError(field, message);
    } else {
        clearFieldError(field);
    }
    
    return isValid;
}

function showFieldError(field, message) {
    field.classList.add('border-red-500');
    
    let errorDiv = field.parentNode.querySelector('.field-error');
    if (!errorDiv) {
        errorDiv = document.createElement('div');
        errorDiv.className = 'field-error text-red-400 text-sm mt-1';
        field.parentNode.appendChild(errorDiv);
    }
    errorDiv.textContent = message;
}

function clearFieldError(field) {
    field.classList.remove('border-red-500');
    const errorDiv = field.parentNode.querySelector('.field-error');
    if (errorDiv) {
        errorDiv.remove();
    }
}

// Animation Observers
function initAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-fade-in');
            }
        });
    }, observerOptions);
    
    // Observe elements for animation
    document.querySelectorAll('.card, .feature-card, .stats-card, .job-card').forEach(el => {
        observer.observe(el);
    });
}

// Particle Animation
function initParticles() {
    const particles = document.querySelectorAll('.fixed .absolute');
    particles.forEach((particle, index) => {
        // Random movement animation
        setInterval(() => {
            const x = Math.random() * 20 - 10;
            const y = Math.random() * 20 - 10;
            particle.style.transform = `translate(${x}px, ${y}px)`;
        }, 3000 + index * 1000);
    });
}

// Utility Functions
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

// Quick action functions for AI assistant
function setMessage(message) {
    const chatInput = document.getElementById('chat-input');
    if (chatInput) {
        chatInput.value = message;
        chatInput.focus();
        
        // Add visual feedback
        chatInput.style.transform = 'scale(1.02)';
        setTimeout(() => {
            chatInput.style.transform = 'scale(1)';
        }, 200);
    }
}