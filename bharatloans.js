// Mobile Menu Toggle
document.getElementById('mobile-menu-btn').addEventListener('click', function() {
    const mobileMenu = document.getElementById('mobile-menu');
    mobileMenu.classList.toggle('hidden');
});

// Smooth Scrolling for Navigation Links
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

// EMI Calculator
function calculateEMI(principal, rate, tenure) {
    const monthlyRate = rate / (12 * 100);
    const emi = (principal * monthlyRate * Math.pow(1 + monthlyRate, tenure)) / 
                (Math.pow(1 + monthlyRate, tenure) - 1);
    return Math.round(emi);
}

function updateCalculator() {
    const loanAmount = document.getElementById('loan-amount').value;
    const loanTenure = document.getElementById('loan-tenure').value;
    const interestRate = 12; // Default rate
    
    // Update display values
    document.getElementById('amount-display').textContent = 
        '₹' + Number(loanAmount).toLocaleString('en-IN');
    document.getElementById('tenure-display').textContent = loanTenure + ' months';
    
    // Calculate and display EMI
    const emi = calculateEMI(loanAmount, interestRate, loanTenure);
    document.getElementById('emi-display').textContent = '₹' + emi.toLocaleString('en-IN');
}

// Event listeners for calculator
document.getElementById('loan-amount').addEventListener('input', updateCalculator);
document.getElementById('loan-tenure').addEventListener('input', updateCalculator);

// Initialize calculator
updateCalculator();

// Form Validation
function validateForm(form) {
    const inputs = form.querySelectorAll('input[required], select[required], textarea[required]');
    let isValid = true;
    
    inputs.forEach(input => {
        if (!input.value.trim()) {
            input.classList.add('error');
            isValid = false;
        } else {
            input.classList.remove('error');
            input.classList.add('success');
        }
    });
    
    return isValid;
}

// Contact Form Submission
document.querySelector('#contact form').addEventListener('submit', function(e) {
    e.preventDefault();
    
    if (validateForm(this)) {
        // Show success message
        const button = this.querySelector('button[type="submit"]');
        const originalText = button.textContent;
        button.textContent = 'Sending...';
        button.disabled = true;
        
        // Simulate form submission
        setTimeout(() => {
            button.textContent = 'Message Sent!';
            button.classList.add('bg-green-600');
            this.reset();
            
            setTimeout(() => {
                button.textContent = originalText;
                button.disabled = false;
                button.classList.remove('bg-green-600');
            }, 3000);
        }, 2000);
    }
});

// Apply Now Button Handlers
document.querySelectorAll('button:contains("Apply Now"), button:contains("Get Loan in 24 Hours")').forEach(button => {
    button.addEventListener('click', function() {
        // Create and show modal
        showLoanApplicationModal();
    });
});

function showLoanApplicationModal() {
    const modal = document.createElement('div');
    modal.className = 'fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4';
    modal.innerHTML = `
        <div class="bg-white rounded-2xl p-8 max-w-md w-full max-h-90vh overflow-y-auto">
            <div class="flex justify-between items-center mb-6">
                <h3 class="text-2xl font-bold text-gray-800">Quick Loan Application</h3>
                <button onclick="this.closest('.fixed').remove()" class="text-gray-500 hover:text-gray-700">
                    <i class="fas fa-times text-xl"></i>
                </button>
            </div>
            <form id="loan-application-form" class="space-y-4">
                <div class="grid grid-cols-2 gap-4">
                    <div>
                        <label class="block text-gray-600 mb-2">First Name*</label>
                        <input type="text" required class="w-full p-3 border border-gray-300 rounded-lg focus:border-blue-500 focus:outline-none">
                    </div>
                    <div>
                        <label class="block text-gray-600 mb-2">Last Name*</label>
                        <input type="text" required class="w-full p-3 border border-gray-300 rounded-lg focus:border-blue-500 focus:outline-none">
                    </div>
                </div>
                <div>
                    <label class="block text-gray-600 mb-2">Mobile Number*</label>
                    <input type="tel" required class="w-full p-3 border border-gray-300 rounded-lg focus:border-blue-500 focus:outline-none">
                </div>
                <div>
                    <label class="block text-gray-600 mb-2">Email Address*</label>
                    <input type="email" required class="w-full p-3 border border-gray-300 rounded-lg focus:border-blue-500 focus:outline-none">
                </div>
                <div>
                    <label class="block text-gray-600 mb-2">Loan Type*</label>
                    <select required class="w-full p-3 border border-gray-300 rounded-lg focus:border-blue-500 focus:outline-none">
                        <option value="">Select Loan Type</option>
                        <option value="personal">Personal Loan</option>
                        <option value="business">Business Loan</option>
                        <option value="home">Home Loan</option>
                        <option value="vehicle">Vehicle Loan</option>
                        <option value="education">Education Loan</option>
                    </select>
                </div>
                <div>
                    <label class="block text-gray-600 mb-2">Loan Amount*</label>
                    <select required class="w-full p-3 border border-gray-300 rounded-lg focus:border-blue-500 focus:outline-none">
                        <option value="">Select Amount</option>
                        <option value="50000">₹50,000 - ₹1,00,000</option>
                        <option value="200000">₹1,00,000 - ₹5,00,000</option>
                        <option value="1000000">₹5,00,000 - ₹20,00,000</option>
                        <option value="2500000">₹20,00,000 - ₹50,00,000</option>
                        <option value="5000000">Above ₹50,00,000</option>
                    </select>
                </div>
                <div>
                    <label class="block text-gray-600 mb-2">Monthly Income*</label>
                    <select required class="w-full p-3 border border-gray-300 rounded-lg focus:border-blue-500 focus:outline-none">
                        <option value="">Select Income Range</option>
                        <option value="25000">₹15,000 - ₹25,000</option>
                        <option value="50000">₹25,000 - ₹50,000</option>
                        <option value="100000">₹50,000 - ₹1,00,000</option>
                        <option value="200000">₹1,00,000 - ₹2,00,000</option>
                        <option value="500000">Above ₹2,00,000</option>
                    </select>
                </div>
                <div class="flex items-center space-x-2">
                    <input type="checkbox" id="terms" required class="rounded">
                    <label for="terms" class="text-sm text-gray-600">
                        I agree to the <a href="#" class="text-blue-600 underline">Terms & Conditions</a> and <a href="#" class="text-blue-600 underline">Privacy Policy</a>
                    </label>
                </div>
                <button type="submit" class="w-full bg-gradient-to-r from-blue-800 to-blue-600 text-white py-4 rounded-lg font-bold hover:shadow-lg transition-all duration-300">
                    Submit Application
                </button>
            </form>
        </div>
    `;
    
    document.body.appendChild(modal);
    
    // Handle form submission
    modal.querySelector('#loan-application-form').addEventListener('submit', function(e) {
        e.preventDefault();
        
        if (validateForm(this)) {
            const button = this.querySelector('button[type="submit"]');
            button.innerHTML = '<i class="fas fa-spinner fa-spin mr-2"></i>Processing...';
            button.disabled = true;
            
            setTimeout(() => {
                button.innerHTML = '<i class="fas fa-check mr-2"></i>Application Submitted!';
                button.classList.remove('from-blue-800', 'to-blue-600');
                button.classList.add('bg-green-600');
                
                setTimeout(() => {
                    modal.remove();
                    showSuccessMessage();
                }, 2000);
            }, 3000);
        }
    });
}

function showSuccessMessage() {
    const successModal = document.createElement('div');
    successModal.className = 'fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4';
    successModal.innerHTML = `
        <div class="bg-white rounded-2xl p-8 max-w-md w-full text-center">
            <div class="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <i class="fas fa-check text-green-600 text-2xl"></i>
            </div>
            <h3 class="text-2xl font-bold text-gray-800 mb-4">Application Submitted Successfully!</h3>
            <p class="text-gray-600 mb-6">
                Thank you for choosing Bharat Loan. Our team will review your application and contact you within 24 hours.
            </p>
            <p class="text-sm text-gray-500 mb-6">
                Application ID: BL${Date.now().toString().slice(-6)}
            </p>
            <button onclick="this.closest('.fixed').remove()" class="bg-blue-600 text-white px-8 py-3 rounded-full font-bold hover:bg-blue-700 transition-colors">
                OK
            </button>
        </div>
    `;
    
    document.body.appendChild(successModal);
}

// Navbar scroll effect
window.addEventListener('scroll', function() {
    const navbar = document.querySelector('nav');
    if (window.scrollY > 100) {
        navbar.classList.add('bg-white', 'shadow-lg');
        navbar.classList.remove('bg-transparent');
    } else {
        navbar.classList.remove('bg-white', 'shadow-lg');
        navbar.classList.add('bg-transparent');
    }
});

// Active navigation highlighting
window.addEventListener('scroll', function() {
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('nav a[href^="#"]');
    
    let current = '';
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (scrollY >= (sectionTop - 200)) {
            current = section.getAttribute('id');
        }
    });
    
    navLinks.forEach(link => {
        link.classList.remove('nav-active');
        if (link.getAttribute('href') === '#' + current) {
            link.classList.add('nav-active');
        }
    });
});

// Animation on scroll
function animateOnScroll() {
    const elements = document.querySelectorAll('.card-hover, .bg-white');
    
    elements.forEach(element => {
        const elementTop = element.getBoundingClientRect().top;
        const elementVisible = 150;
        
        if (elementTop < window.innerHeight - elementVisible) {
            element.classList.add('animate-fadeInUp');
        }
    });
}

window.addEventListener('scroll', animateOnScroll);

// Initialize animations
document.addEventListener('DOMContentLoaded', function() {
    animateOnScroll();
    
    // Add floating animation to hero calculator
    const calculator = document.querySelector('.bg-white.p-8.rounded-2xl.shadow-2xl');
    if (calculator) {
        calculator.classList.add('animate-float');
    }
});

// Utility function to format numbers
function formatCurrency(amount) {
    return new Intl.NumberFormat('en-IN', {
        style: 'currency',
        currency: 'INR',
        minimumFractionDigits: 0,
        maximumFractionDigits: 0
    }).format(amount);
}

// Utility function to format numbers in Indian system
function formatIndianNumber(num) {
    return num.toLocaleString('en-IN');
}

// Real-time form validation
document.addEventListener('input', function(e) {
    if (e.target.matches('input[type="email"]')) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (emailRegex.test(e.target.value)) {
            e.target.classList.remove('error');
            e.target.classList.add('success');
        } else {
            e.target.classList.remove('success');
            e.target.classList.add('error');
        }
    }
    
    if (e.target.matches('input[type="tel"]')) {
        const phoneRegex = /^[6-9]\d{9}$/;
        if (phoneRegex.test(e.target.value)) {
            e.target.classList.remove('error');
            e.target.classList.add('success');
        } else {
            e.target.classList.remove('success');
            e.target.classList.add('error');
        }
    }
});

// Preloader
window.addEventListener('load', function() {
    const preloader = document.getElementById('preloader');
    if (preloader) {
        preloader.style.display = 'none';
    }
});

// Error handling
window.addEventListener('error', function(e) {
    console.log('Error caught:', e.error);
});

// Performance optimization - Lazy loading
if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.classList.remove('lazy');
                imageObserver.unobserve(img);
            }
        });
    });
    
    document.querySelectorAll('img[data-src]').forEach(img => {
        imageObserver.observe(img);
    });
}