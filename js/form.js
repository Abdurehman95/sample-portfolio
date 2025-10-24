/**
 * Contact Form Handler
 * Handles form validation, submission, and user feedback
 */

class ContactForm {
    constructor() {
        this.form = document.getElementById('contactForm');
        this.inputs = {
            name: document.getElementById('name'),
            email: document.getElementById('email'),
            subject: document.getElementById('subject'),
            message: document.getElementById('message')
        };
        this.errors = {
            name: document.getElementById('nameError'),
            email: document.getElementById('emailError'),
            subject: document.getElementById('subjectError'),
            message: document.getElementById('messageError')
        };
        this.submitButton = this.form.querySelector('button[type="submit"]');
        this.btnText = this.submitButton.querySelector('.btn-text');
        this.btnLoading = this.submitButton.querySelector('.btn-loading');
        
        this.init();
    }
    
    init() {
        if (!this.form) return;
        
        this.attachEventListeners();
        this.addInputAnimations();
    }
    
    attachEventListeners() {
        // Form submission
        this.form.addEventListener('submit', (e) => {
            e.preventDefault();
            this.handleSubmit();
        });
        
        // Real-time validation
        Object.keys(this.inputs).forEach(key => {
            const input = this.inputs[key];
            if (input) {
                input.addEventListener('blur', () => this.validateField(key));
                input.addEventListener('input', () => this.clearFieldError(key));
            }
        });
        
        // Prevent form submission on Enter in text inputs (except textarea)
        Object.keys(this.inputs).forEach(key => {
            const input = this.inputs[key];
            if (input && input.type !== 'textarea') {
                input.addEventListener('keypress', (e) => {
                    if (e.key === 'Enter') {
                        e.preventDefault();
                        this.focusNextField(key);
                    }
                });
            }
        });
    }
    
    addInputAnimations() {
        Object.values(this.inputs).forEach(input => {
            if (!input) return;
            
            // Add focus animations
            input.addEventListener('focus', () => {
                input.parentElement.classList.add('focused');
                input.classList.add('form-input-focus');
            });
            
            input.addEventListener('blur', () => {
                input.parentElement.classList.remove('focused');
                input.classList.remove('form-input-focus');
            });
            
            // Add floating label effect
            const label = input.parentElement.querySelector('.form-label');
            if (label) {
                const updateLabel = () => {
                    if (input.value.trim() !== '') {
                        label.classList.add('filled');
                    } else {
                        label.classList.remove('filled');
                    }
                };
                
                input.addEventListener('input', updateLabel);
                updateLabel(); // Check initial state
            }
        });
    }
    
    validateField(fieldName) {
        const input = this.inputs[fieldName];
        const value = input.value.trim();
        let isValid = true;
        let errorMessage = '';
        
        switch (fieldName) {
            case 'name':
                if (!value) {
                    errorMessage = 'Name is required';
                    isValid = false;
                } else if (value.length < 2) {
                    errorMessage = 'Name must be at least 2 characters';
                    isValid = false;
                } else if (!/^[a-zA-Z\s-']+$/.test(value)) {
                    errorMessage = 'Name contains invalid characters';
                    isValid = false;
                }
                break;
                
            case 'email':
                const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
                if (!value) {
                    errorMessage = 'Email is required';
                    isValid = false;
                } else if (!emailRegex.test(value)) {
                    errorMessage = 'Please enter a valid email address';
                    isValid = false;
                }
                break;
                
            case 'subject':
                if (!value) {
                    errorMessage = 'Subject is required';
                    isValid = false;
                } else if (value.length < 3) {
                    errorMessage = 'Subject must be at least 3 characters';
                    isValid = false;
                }
                break;
                
            case 'message':
                if (!value) {
                    errorMessage = 'Message is required';
                    isValid = false;
                } else if (value.length < 10) {
                    errorMessage = 'Message must be at least 10 characters';
                    isValid = false;
                } else if (value.length > 1000) {
                    errorMessage = 'Message must not exceed 1000 characters';
                    isValid = false;
                }
                break;
        }
        
        this.showFieldError(fieldName, errorMessage, isValid);
        return isValid;
    }
    
    showFieldError(fieldName, message, isValid) {
        const input = this.inputs[fieldName];
        const errorElement = this.errors[fieldName];
        
        if (!input || !errorElement) return;
        
        if (!isValid) {
            errorElement.textContent = message;
            errorElement.style.display = 'block';
            input.classList.add('error');
            input.classList.add('form-error-shake');
            
            setTimeout(() => {
                input.classList.remove('form-error-shake');
            }, 500);
        } else {
            errorElement.textContent = '';
            errorElement.style.display = 'none';
            input.classList.remove('error');
        }
    }
    
    clearFieldError(fieldName) {
        const input = this.inputs[fieldName];
        const errorElement = this.errors[fieldName];
        
        if (input && errorElement && input.classList.contains('error')) {
            errorElement.textContent = '';
            errorElement.style.display = 'none';
            input.classList.remove('error');
        }
    }
    
    validateForm() {
        let isFormValid = true;
        
        Object.keys(this.inputs).forEach(key => {
            if (!this.validateField(key)) {
                isFormValid = false;
            }
        });
        
        return isFormValid;
    }
    
    async handleSubmit() {
        if (!this.validateForm()) {
            this.showNotification('Please fix the errors above', 'error');
            return;
        }
        
        this.setLoadingState(true);
        
        try {
            // Simulate form submission (replace with actual API call)
            const formData = this.getFormData();
            
            // Simulate API delay
            await this.simulateFormSubmission(formData);
            
            this.showNotification('Message sent successfully! I\'ll get back to you soon.', 'success');
            this.resetForm();
            
        } catch (error) {
            console.error('Form submission error:', error);
            this.showNotification('Something went wrong. Please try again later.', 'error');
        } finally {
            this.setLoadingState(false);
        }
    }
    
    getFormData() {
        return {
            name: this.inputs.name.value.trim(),
            email: this.inputs.email.value.trim(),
            subject: this.inputs.subject.value.trim(),
            message: this.inputs.message.value.trim(),
            timestamp: new Date().toISOString()
        };
    }
    
    async simulateFormSubmission(data) {
        // In a real application, this would be an actual API call
        return new Promise((resolve, reject) => {
            setTimeout(() => {
                // Simulate random success/failure for demonstration
                if (Math.random() > 0.1) { // 90% success rate
                    console.log('Form submitted:', data);
                    resolve(data);
                } else {
                    reject(new Error('Simulated network error'));
                }
            }, 2000);
        });
    }
    
    setLoadingState(isLoading) {
        if (isLoading) {
            this.submitButton.disabled = true;
            this.btnText.style.display = 'none';
            this.btnLoading.style.display = 'flex';
            this.submitButton.classList.add('loading');
        } else {
            this.submitButton.disabled = false;
            this.btnText.style.display = 'block';
            this.btnLoading.style.display = 'none';
            this.submitButton.classList.remove('loading');
        }
    }
    
    resetForm() {
        this.form.reset();
        
        // Clear all errors
        Object.keys(this.errors).forEach(key => {
            this.clearFieldError(key);
        });
        
        // Remove filled labels
        const labels = this.form.querySelectorAll('.form-label');
        labels.forEach(label => label.classList.remove('filled'));
        
        // Add reset animation
        this.form.style.animation = 'fadeOut 0.3s ease';
        setTimeout(() => {
            this.form.style.animation = 'fadeIn 0.5s ease';
        }, 300);
    }
    
    focusNextField(currentField) {
        const fieldOrder = ['name', 'email', 'subject', 'message'];
        const currentIndex = fieldOrder.indexOf(currentField);
        
        if (currentIndex < fieldOrder.length - 1) {
            const nextField = fieldOrder[currentIndex + 1];
            const nextInput = this.inputs[nextField];
            if (nextInput) {
                nextInput.focus();
            }
        } else {
            // If we're on the last field, submit the form
            this.handleSubmit();
        }
    }
    
    showNotification(message, type = 'info') {
        // Remove existing notifications
        const existing = document.querySelectorAll('.notification');
        existing.forEach(notif => notif.remove());
        
        // Create notification element
        const notification = document.createElement('div');
        notification.className = `notification notification-${type}`;
        notification.innerHTML = `
            <div class="notification-content">
                <i class="fas fa-${this.getNotificationIcon(type)}"></i>
                <span>${message}</span>
                <button class="notification-close">
                    <i class="fas fa-times"></i>
                </button>
            </div>
        `;
        
        // Add styles
        notification.style.cssText = `
            position: fixed;
            top: 100px;
            right: 20px;
            background: ${type === 'success' ? '#10B981' : type === 'error' ? '#EF4444' : '#3B82F6'};
            color: white;
            padding: 16px 20px;
            border-radius: 12px;
            box-shadow: 0 10px 25px rgba(0,0,0,0.2);
            z-index: 10000;
            min-width: 300px;
            transform: translateX(100%);
            transition: transform 0.3s ease;
        `;
        
        // Add notification content styles
        const content = notification.querySelector('.notification-content');
        content.style.cssText = `
            display: flex;
            align-items: center;
            gap: 12px;
        `;
        
        const closeBtn = notification.querySelector('.notification-close');
        closeBtn.style.cssText = `
            background: none;
            border: none;
            color: white;
            cursor: pointer;
            padding: 4px;
            margin-left: auto;
        `;
        
        document.body.appendChild(notification);
        
        // Animate in
        setTimeout(() => {
            notification.style.transform = 'translateX(0)';
        }, 10);
        
        // Auto-remove after 5 seconds
        const autoRemove = setTimeout(() => {
            this.removeNotification(notification);
        }, 5000);
        
        // Manual close
        closeBtn.addEventListener('click', () => {
            clearTimeout(autoRemove);
            this.removeNotification(notification);
        });
    }
    
    removeNotification(notification) {
        notification.style.transform = 'translateX(100%)';
        setTimeout(() => {
            if (notification.parentNode) {
                notification.parentNode.removeChild(notification);
            }
        }, 300);
    }
    
    getNotificationIcon(type) {
        switch (type) {
            case 'success': return 'check-circle';
            case 'error': return 'exclamation-circle';
            case 'warning': return 'exclamation-triangle';
            default: return 'info-circle';
        }
    }
}

// Character counter for textarea
function initCharacterCounter() {
    const messageTextarea = document.getElementById('message');
    if (!messageTextarea) return;
    
    const counter = document.createElement('div');
    counter.className = 'character-counter';
    counter.style.cssText = `
        font-size: 12px;
        color: var(--text-muted);
        text-align: right;
        margin-top: 4px;
    `;
    
    messageTextarea.parentElement.appendChild(counter);
    
    const updateCounter = () => {
        const current = messageTextarea.value.length;
        const max = 1000;
        counter.textContent = `${current}/${max}`;
        
        if (current > max * 0.9) {
            counter.style.color = 'var(--secondary-color)';
        } else {
            counter.style.color = 'var(--text-muted)';
        }
    };
    
    messageTextarea.addEventListener('input', updateCounter);
    updateCounter();
}

// Auto-resize textarea
function initAutoResize() {
    const textarea = document.getElementById('message');
    if (!textarea) return;
    
    const resize = () => {
        textarea.style.height = 'auto';
        textarea.style.height = Math.min(textarea.scrollHeight, 200) + 'px';
    };
    
    textarea.addEventListener('input', resize);
    resize();
}

// Form field animations CSS
const formStyles = document.createElement('style');
formStyles.textContent = `
    .form-group {
        position: relative;
    }
    
    .form-label {
        transition: all 0.3s ease;
        pointer-events: none;
    }
    
    .form-group.focused .form-label {
        color: var(--primary-color);
        transform: translateY(-2px);
    }
    
    .form-input.error,
    .form-textarea.error {
        border-color: var(--secondary-color);
        box-shadow: 0 0 0 3px rgba(239, 68, 68, 0.1);
    }
    
    .notification {
        font-family: var(--font-primary);
        font-size: 14px;
        font-weight: 500;
    }
    
    .character-counter {
        transition: color 0.3s ease;
    }
    
    @keyframes fadeOut {
        from { opacity: 1; transform: translateY(0); }
        to { opacity: 0.3; transform: translateY(-10px); }
    }
    
    @keyframes fadeIn {
        from { opacity: 0.3; transform: translateY(-10px); }
        to { opacity: 1; transform: translateY(0); }
    }
`;
document.head.appendChild(formStyles);

// Initialize form when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    new ContactForm();
    initCharacterCounter();
    initAutoResize();
});

// Add accessibility improvements
document.addEventListener('DOMContentLoaded', () => {
    const formInputs = document.querySelectorAll('.form-input, .form-textarea');
    
    formInputs.forEach(input => {
        // Add ARIA attributes
        input.setAttribute('aria-required', 'true');
        
        // Associate error messages with inputs
        const errorId = input.id + 'Error';
        const errorElement = document.getElementById(errorId);
        if (errorElement) {
            input.setAttribute('aria-describedby', errorId);
            
        }
    });
});




/**
 * Contact Form Handler (Updated)
 * - Disables browser default validation
 * - Runs validation only when the user clicks the Send button
 * - Custom error, success, and animation effects included
 */

