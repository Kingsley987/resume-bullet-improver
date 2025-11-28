// DOM Elements
const bulletInput = document.getElementById('bullet-input');
const charCount = document.getElementById('char-count');
const jobRoleSelect = document.getElementById('job-role');
const submitBtn = document.getElementById('submit-btn');
const errorMessage = document.getElementById('error-message');
const outputSection = document.getElementById('output-section');
const outputText = document.getElementById('output-text');
const copyBtn = document.getElementById('copy-btn');
const copyMessage = document.getElementById('copy-message');
const loading = document.getElementById('loading');

// State
let isProcessing = false;

// Initialize
function init() {
    setupEventListeners();
    console.log('Resume Bullet Point Improver loaded');
}

// Event Listeners
function setupEventListeners() {
    // Character counter
    bulletInput.addEventListener('input', updateCharacterCount);
    
    // Submit button
    submitBtn.addEventListener('click', handleSubmit);
    
    // Copy button
    copyBtn.addEventListener('click', handleCopy);
    
    // Clear error on input change
    bulletInput.addEventListener('input', clearError);
    
    // Keyboard support - Enter to submit (with Ctrl/Cmd)
    bulletInput.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) {
            e.preventDefault();
            handleSubmit();
        }
    });
}

// Update character count display
function updateCharacterCount() {
    const length = bulletInput.value.length;
    charCount.textContent = `${length} / 500`;
    
    // Visual feedback for approaching limit
    if (length > 450) {
        charCount.style.color = '#c33';
    } else if (length > 400) {
        charCount.style.color = '#f90';
    } else {
        charCount.style.color = '#888';
    }
}

// Clear error message
function clearError() {
    errorMessage.classList.remove('show');
    errorMessage.textContent = '';
}

// Show error message
function showError(message) {
    errorMessage.textContent = message;
    errorMessage.classList.add('show');
    // Screen reader will announce due to role="alert" and aria-live="assertive"
}

// Handle form submission
async function handleSubmit() {
    if (isProcessing) return;
    
    clearError();
    
    const bulletPoint = bulletInput.value;
    const jobRole = jobRoleSelect.value;
    
    // Validate input
    const validation = validateBulletPoint(bulletPoint);
    
    if (!validation.valid) {
        showError(validation.error);
        return;
    }
    
    // Show loading state
    setLoadingState(true);
    
    try {
        // Call API
        const result = await improveBulletPoint(validation.sanitized, jobRole);
        
        if (result.success) {
            displayOutput(result.improved);
        } else {
            showError(result.error || 'Unable to process request. Please try again');
        }
    } catch (error) {
        showError(error.message);
    } finally {
        setLoadingState(false);
    }
}

// Set loading state
function setLoadingState(isLoading) {
    isProcessing = isLoading;
    submitBtn.disabled = isLoading;
    
    if (isLoading) {
        loading.style.display = 'block';
        outputSection.style.opacity = '0.5';
    } else {
        loading.style.display = 'none';
        outputSection.style.opacity = '1';
    }
}

// Display improved output
function displayOutput(improvedText) {
    outputText.textContent = improvedText;
    copyBtn.style.display = 'inline-block';
    copyMessage.textContent = '';
    
    // Clear input for next submission while keeping output visible
    bulletInput.value = '';
    updateCharacterCount();
    
    // Re-enable submit button for next submission
    submitBtn.disabled = false;
    
    // Focus on copy button for keyboard users
    setTimeout(() => copyBtn.focus(), 100);
}

// Handle copy to clipboard
async function handleCopy() {
    const textToCopy = outputText.textContent;
    
    if (!textToCopy) {
        return;
    }
    
    try {
        // Try using modern Clipboard API
        if (navigator.clipboard && navigator.clipboard.writeText) {
            await navigator.clipboard.writeText(textToCopy);
            showCopySuccess();
        } else {
            // Fallback for older browsers
            copyToClipboardFallback(textToCopy);
            showCopySuccess();
        }
    } catch (error) {
        console.error('Copy failed:', error);
        showCopyError();
    }
}

// Fallback copy method for older browsers
function copyToClipboardFallback(text) {
    const textArea = document.createElement('textarea');
    textArea.value = text;
    textArea.style.position = 'fixed';
    textArea.style.left = '-999999px';
    document.body.appendChild(textArea);
    textArea.select();
    
    try {
        document.execCommand('copy');
    } catch (error) {
        throw new Error('Copy failed');
    } finally {
        document.body.removeChild(textArea);
    }
}

// Show copy success message
function showCopySuccess() {
    copyMessage.textContent = '✓ Copied to clipboard!';
    copyMessage.style.color = '#10b981';
    
    // Clear message after 2 seconds
    setTimeout(() => {
        copyMessage.textContent = '';
    }, 2000);
}

// Show copy error message
function showCopyError() {
    copyMessage.textContent = 'Copy failed. Please select and copy the text manually';
    copyMessage.style.color = '#c33';
    
    // Clear message after 4 seconds
    setTimeout(() => {
        copyMessage.textContent = '';
    }, 4000);
}

// Initialize app when DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
} else {
    init();
}
