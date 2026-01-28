// User state management
let currentUser = null;
let userRole = null;

// Demo data
const users = {
    'demo@client.com': { role: 'client', name: 'Demo Client', password: 'password' },
    'admin@studio.com': { role: 'admin', name: 'Studio Admin', password: 'admin123' }
};

// Navigation and UI functions
function showLogin() {
    console.log('showLogin function called');
    const modal = document.getElementById('login-modal');
    if (modal) {
        modal.style.display = 'block';
        console.log('Login modal displayed');
    } else {
        console.error('Login modal not found');
    }
}

function showSignup() {
    alert('Signup functionality would be implemented here. For demo, use: demo@client.com / password');
}

function showBooking() {
    console.log('showBooking function called');
    const modal = document.getElementById('booking-modal');
    if (modal) {
        modal.style.display = 'block';
        console.log('Booking modal displayed');
    } else {
        console.error('Booking modal not found');
    }
}

function closeModal(modalId) {
    console.log('Closing modal:', modalId);
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.style.display = 'none';
    }
}

function handleLogin(event) {
    event.preventDefault();
    const email = document.getElementById('login-email').value;
    const password = document.getElementById('login-password').value;
    
    if (users[email] && users[email].password === password) {
        currentUser = users[email];
        userRole = users[email].role;
        
        closeModal('login-modal');
        
        if (userRole === 'client') {
            showClientDashboard();
        } else if (userRole === 'admin') {
            showAdminPanel();
        }
    } else {
        alert('Invalid credentials. Try demo@client.com / password or admin@studio.com / admin123');
    }
}

function logout() {
    currentUser = null;
    userRole = null;
    showMainContent();
}

function showMainContent() {
    document.getElementById('main-content').style.display = 'block';
    document.getElementById('client-dashboard').style.display = 'none';
    document.getElementById('admin-panel').style.display = 'none';
    
    // Update auth buttons
    const authButtons = document.querySelector('.auth-buttons');
    authButtons.innerHTML = `
        <a href="#" class="btn btn-secondary" id="login-btn">Login</a>
        <a href="#" class="btn btn-primary" id="booking-btn">Book Session</a>
    `;
    
    // Re-setup event listeners for new buttons
    setupAuthButtons();
}

function showClientDashboard() {
    document.getElementById('main-content').style.display = 'none';
    document.getElementById('client-dashboard').style.display = 'block';
    document.getElementById('admin-panel').style.display = 'none';
    
    // Update client name
    document.getElementById('client-name').textContent = currentUser.name;
    
    // Update auth buttons
    const authButtons = document.querySelector('.auth-buttons');
    authButtons.innerHTML = `
        <span style="color: white; margin-right: 1rem;">Welcome, ${currentUser.name}</span>
        <a href="#" class="btn btn-secondary" id="logout-btn">Logout</a>
    `;
    
    // Setup logout button
    setupLogoutButtons();
}

function showAdminPanel() {
    document.getElementById('main-content').style.display = 'none';
    document.getElementById('client-dashboard').style.display = 'none';
    document.getElementById('admin-panel').style.display = 'block';
    
    // Update auth buttons
    const authButtons = document.querySelector('.auth-buttons');
    authButtons.innerHTML = `
        <span style="color: white; margin-right: 1rem;">Admin: ${currentUser.name}</span>
        <a href="#" class="btn btn-secondary" id="admin-logout-btn">Logout</a>
    `;
    
    // Setup logout button
    setupLogoutButtons();
}

function showAdminTab(tabName, targetElement) {
    // Hide all admin content
    const contents = document.querySelectorAll('.admin-content');
    contents.forEach(content => content.classList.remove('active'));
    
    // Remove active class from all tabs
    const tabs = document.querySelectorAll('.admin-tab');
    tabs.forEach(tab => tab.classList.remove('active'));
    
    // Show selected content and activate tab
    document.getElementById(`admin-${tabName}`).classList.add('active');
    if (targetElement) targetElement.classList.add('active');
}

function handleBooking(event) {
    event.preventDefault();
    alert('Booking request submitted successfully! We will contact you within 24 hours to confirm your session.');
    closeModal('booking-modal');
}

function showPayment(item) {
    const paymentDetails = document.getElementById('payment-details');
    let details = '';
    
    switch(item) {
        case 'photo1':
        case 'photo2':
        case 'photo3':
        case 'photo4':
            details = `
                <div style="padding: 1rem; background: #f8f9fa; border-radius: 5px; margin-bottom: 1rem;">
                    <h3>Single Photo Purchase</h3>
                    <p><strong>Item:</strong> High-resolution edited photo</p>
                    <p><strong>Format:</strong> JPG (300 DPI)</p>
                    <p><strong>Price:</strong> $25.00</p>
                </div>
            `;
            break;
        case 'package-basic':
            details = `
                <div style="padding: 1rem; background: #f8f9fa; border-radius: 5px; margin-bottom: 1rem;">
                    <h3>Basic Package</h3>
                    <p><strong>Includes:</strong> 15 professionally edited photos</p>
                    <p><strong>Format:</strong> High-resolution JPG files</p>
                    <p><strong>Delivery:</strong> Digital download</p>
                    <p><strong>Price:</strong> $299.00</p>
                </div>
            `;
            break;
        case 'package-premium':
            details = `
                <div style="padding: 1rem; background: #f8f9fa; border-radius: 5px; margin-bottom: 1rem;">
                    <h3>Premium Package</h3>
                    <p><strong>Includes:</strong> All 45 edited photos + 10 prints</p>
                    <p><strong>Format:</strong> High-resolution JPG + RAW files</p>
                    <p><strong>Prints:</strong> 8x10 professional prints</p>
                    <p><strong>Delivery:</strong> Digital download + shipped prints</p>
                    <p><strong>Price:</strong> $599.00</p>
                </div>
            `;
            break;
    }
    
    paymentDetails.innerHTML = details;
    document.getElementById('payment-modal').style.display = 'block';
}

function handlePayment(event) {
    event.preventDefault();
    alert('Payment processed successfully! Your photos will be available for download immediately.');
    closeModal('payment-modal');
    
    // Simulate payment success - remove watermarks and enable downloads
    setTimeout(() => {
        alert('Your photos are now ready for download! Check your email for download links.');
    }, 1000);
}

function enrollCourse(courseId) {
    if (!currentUser) {
        alert('Please log in to enroll in courses.');
        showLogin();
        return;
    }
    
    const courses = {
        'fundamentals': { name: 'Photography Fundamentals', price: '$149' },
        'lighting': { name: 'Advanced Lighting Techniques', price: '$249' },
        'business': { name: 'Photography Business Mastery', price: '$399' }
    };
    
    const course = courses[courseId];
    if (confirm(`Enroll in ${course.name} for ${course.price}?`)) {
        alert(`Successfully enrolled in ${course.name}! You can now access the course content from your dashboard.`);
    }
}

function showAddClient() {
    const clientData = prompt('Enter client details (Name, Email, Session Type):');
    if (clientData) {
        alert('Client added successfully!');
    }
}

function showAddCourse() {
    const courseData = prompt('Enter course details (Title, Price, Description):');
    if (courseData) {
        alert('Course added successfully!');
    }
}

// File upload handling
function setupFileUpload() {
    const uploadArea = document.querySelector('.upload-area');
    const fileInput = document.getElementById('photo-upload');
    
    if (uploadArea && fileInput) {
        uploadArea.addEventListener('dragover', (e) => {
            e.preventDefault();
            uploadArea.classList.add('dragover');
        });
        
        uploadArea.addEventListener('dragleave', () => {
            uploadArea.classList.remove('dragover');
        });
        
        uploadArea.addEventListener('drop', (e) => {
            e.preventDefault();
            uploadArea.classList.remove('dragover');
            const files = e.dataTransfer.files;
            handleFileUpload(files);
        });
        
        fileInput.addEventListener('change', (e) => {
            handleFileUpload(e.target.files);
        });
    }
}

function handleFileUpload(files) {
    if (files.length > 0) {
        alert(`${files.length} file(s) selected for upload. Processing...`);
        // Simulate upload progress
        setTimeout(() => {
            alert('Photos uploaded successfully!');
        }, 2000);
    }
}

// Smooth scrolling for navigation links
function setupSmoothScrolling() {
    const links = document.querySelectorAll('a[href^="#"]');
    links.forEach(link => {
        link.addEventListener('click', (e) => {
            const href = link.getAttribute('href');
            if (href !== '#' && href.length > 1) {
                e.preventDefault();
                const target = document.querySelector(href);
                if (target) {
                    target.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            }
        });
    });
}

// Contact form handling
function setupContactForm() {
    const contactForm = document.querySelector('#contact form');
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            alert('Thank you for your message! We will get back to you within 24 hours.');
            contactForm.reset();
        });
    }
}

// Modal click outside to close
function setupModalHandling() {
    const modals = document.querySelectorAll('.modal');
    modals.forEach(modal => {
        modal.addEventListener('click', (e) => {
            if (e.target === modal) {
                modal.style.display = 'none';
            }
        });
    });
}

// Navbar scroll effect
function setupNavbarScroll() {
    const nav = document.querySelector('nav');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 100) {
            nav.style.background = 'rgba(0, 0, 0, 0.95)';
        } else {
            nav.style.background = 'rgba(0, 0, 0, 0.9)';
        }
    });
}

// Initialize everything when page loads
document.addEventListener('DOMContentLoaded', function() {
    console.log('DOM Content Loaded');
    
    setupSmoothScrolling();
    setupContactForm();
    setupModalHandling();
    setupNavbarScroll();
    setupFileUpload();
    setupEventListeners();
    setupEventDelegation(); // Add event delegation as backup
    
    // Show main content by default
    showMainContent();
    
    console.log('Photography Studio Website Loaded Successfully!');
    console.log('Demo Credentials:');
    console.log('Client: demo@client.com / password');
    console.log('Admin: admin@studio.com / admin123');
});

// Event delegation for more reliable event handling
function setupEventDelegation() {
    document.body.addEventListener('click', function(e) {
        // Handle login buttons
        if (e.target.id === 'login-btn' || e.target.id === 'footer-login-btn') {
            e.preventDefault();
            console.log('Login button clicked via delegation');
            showLogin();
        }
        
        // Handle booking buttons
        if (e.target.id === 'booking-btn' || e.target.id === 'hero-booking-btn' || e.target.id === 'footer-booking-btn') {
            e.preventDefault();
            console.log('Booking button clicked via delegation');
            showBooking();
        }
        
        // Handle logout buttons
        if (e.target.id === 'logout-btn' || e.target.id === 'admin-logout-btn') {
            e.preventDefault();
            logout();
        }
        
        // Handle modal close buttons
        if (e.target.id === 'login-close') {
            closeModal('login-modal');
        }
        if (e.target.id === 'booking-close') {
            closeModal('booking-modal');
        }
        if (e.target.id === 'payment-close') {
            closeModal('payment-modal');
        }
        
        // Handle signup link
        if (e.target.id === 'signup-link') {
            e.preventDefault();
            showSignup();
        }
        
        // Handle course enrollment
        if (e.target.hasAttribute('data-course')) {
            const courseId = e.target.getAttribute('data-course');
            enrollCourse(courseId);
        }
        
        // Handle payment buttons
        if (e.target.hasAttribute('data-payment')) {
            const paymentItem = e.target.getAttribute('data-payment');
            showPayment(paymentItem);
        }
        
        // Handle admin tabs
        if (e.target.hasAttribute('data-tab')) {
            const tabName = e.target.getAttribute('data-tab');
            showAdminTab(tabName, e.target);
        }
        
        // Handle admin buttons
        if (e.target.id === 'add-client-btn') {
            showAddClient();
        }
        if (e.target.id === 'add-course-btn') {
            showAddCourse();
        }
    });
}

// Setup all event listeners
function setupEventListeners() {
    // Wait a bit for DOM to be fully ready
    setTimeout(() => {
        // Login and booking buttons
        const loginBtn = document.getElementById('login-btn');
        const bookingBtn = document.getElementById('booking-btn');
        const heroBookingBtn = document.getElementById('hero-booking-btn');
        const footerLoginBtn = document.getElementById('footer-login-btn');
        const footerBookingBtn = document.getElementById('footer-booking-btn');
        
        console.log('Setting up event listeners...');
        console.log('Login button found:', !!loginBtn);
        console.log('Booking button found:', !!bookingBtn);
        
        if (loginBtn) {
            loginBtn.addEventListener('click', (e) => { 
                e.preventDefault(); 
                console.log('Login button clicked');
                showLogin(); 
            });
        }
        if (bookingBtn) {
            bookingBtn.addEventListener('click', (e) => { 
                e.preventDefault(); 
                console.log('Booking button clicked');
                showBooking(); 
            });
        }
        if (heroBookingBtn) {
            heroBookingBtn.addEventListener('click', (e) => { 
                e.preventDefault(); 
                console.log('Hero booking button clicked');
                showBooking(); 
            });
        }
        if (footerLoginBtn) {
            footerLoginBtn.addEventListener('click', (e) => { 
                e.preventDefault(); 
                showLogin(); 
            });
        }
        if (footerBookingBtn) {
            footerBookingBtn.addEventListener('click', (e) => { 
                e.preventDefault(); 
                showBooking(); 
            });
        }
        
        // Modal close buttons
        const loginClose = document.getElementById('login-close');
        const bookingClose = document.getElementById('booking-close');
        const paymentClose = document.getElementById('payment-close');
        
        if (loginClose) loginClose.addEventListener('click', () => closeModal('login-modal'));
        if (bookingClose) bookingClose.addEventListener('click', () => closeModal('booking-modal'));
        if (paymentClose) paymentClose.addEventListener('click', () => closeModal('payment-modal'));
        
        // Forms
        const loginForm = document.getElementById('login-form');
        const bookingForm = document.getElementById('booking-form');
        const paymentForm = document.getElementById('payment-form');
        
        if (loginForm) loginForm.addEventListener('submit', handleLogin);
        if (bookingForm) bookingForm.addEventListener('submit', handleBooking);
        if (paymentForm) paymentForm.addEventListener('submit', handlePayment);
        
        // Signup link
        const signupLink = document.getElementById('signup-link');
        if (signupLink) signupLink.addEventListener('click', (e) => { e.preventDefault(); showSignup(); });
        
        // Course enrollment buttons
        const courseButtons = document.querySelectorAll('[data-course]');
        courseButtons.forEach(btn => {
            btn.addEventListener('click', (e) => {
                const courseId = e.target.getAttribute('data-course');
                enrollCourse(courseId);
            });
        });
        
        // Payment buttons
        const paymentButtons = document.querySelectorAll('[data-payment]');
        paymentButtons.forEach(btn => {
            btn.addEventListener('click', (e) => {
                const paymentItem = e.target.getAttribute('data-payment');
                showPayment(paymentItem);
            });
        });
        
        // Admin tabs
        const adminTabs = document.querySelectorAll('[data-tab]');
        adminTabs.forEach(tab => {
            tab.addEventListener('click', (e) => {
                const tabName = e.target.getAttribute('data-tab');
                showAdminTab(tabName, e.target);
            });
        });
        
        // Admin buttons
        const addClientBtn = document.getElementById('add-client-btn');
        const addCourseBtn = document.getElementById('add-course-btn');
        
        if (addClientBtn) addClientBtn.addEventListener('click', showAddClient);
        if (addCourseBtn) addCourseBtn.addEventListener('click', showAddCourse);
        
        // Upload area click
        const uploadArea = document.querySelector('.upload-area');
        if (uploadArea) {
            uploadArea.addEventListener('click', () => {
                const fileInput = document.getElementById('photo-upload');
                if (fileInput) fileInput.click();
            });
        }
        
    }, 100);
}

// Close modal on Escape key
document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') {
        const modals = document.querySelectorAll('.modal');
        modals.forEach(modal => {
            if (modal.style.display === 'block') {
                modal.style.display = 'none';
            }
        });
    }
});

// Animate elements on scroll
function animateOnScroll() {
    const elements = document.querySelectorAll('.service-card, .portfolio-item, .course-card');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    });
    
    elements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
}

// Call animation function after page load
window.addEventListener('load', animateOnScroll);

// Helper functions for dynamic button setup
function setupAuthButtons() {
    setTimeout(() => {
        const loginBtn = document.getElementById('login-btn');
        const bookingBtn = document.getElementById('booking-btn');
        
        console.log('Setting up auth buttons...');
        console.log('Login button found:', !!loginBtn);
        console.log('Booking button found:', !!bookingBtn);
        
        if (loginBtn) {
            loginBtn.addEventListener('click', (e) => { 
                e.preventDefault(); 
                console.log('Dynamic login button clicked');
                showLogin(); 
            });
        }
        if (bookingBtn) {
            bookingBtn.addEventListener('click', (e) => { 
                e.preventDefault(); 
                console.log('Dynamic booking button clicked');
                showBooking(); 
            });
        }
    }, 100);
}

function setupLogoutButtons() {
    setTimeout(() => {
        const logoutBtn = document.getElementById('logout-btn');
        const adminLogoutBtn = document.getElementById('admin-logout-btn');
        
        if (logoutBtn) {
            logoutBtn.addEventListener('click', (e) => { 
                e.preventDefault(); 
                logout(); 
            });
        }
        if (adminLogoutBtn) {
            adminLogoutBtn.addEventListener('click', (e) => { 
                e.preventDefault(); 
                logout(); 
            });
        }
    }, 100);
}