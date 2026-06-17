/**
 * TopDeal Services Revamp - Contact Form Logic & Sheets API Hook
 * Features: Spam Honeypot checks, Email/Malaysia Phone validations, Google Sheets API triggers.
 */

// REPLACE THIS STRING WITH YOUR DEPLOYED GOOGLE APPS SCRIPT WEB APP URL
const GOOGLE_APPS_SCRIPT_URL = "https://script.google.com/macros/s/AKfycbz_rXyZ9Yf_dummy_placeholder/exec";

document.addEventListener('DOMContentLoaded', () => {
  initContactForm();
});

/**
 * Initializes listeners, honeypots, fields validation and sheet submission routines
 */
function initContactForm() {
  const form = document.getElementById('topdeal-contact-form');
  if (!form) return;

  form.addEventListener('submit', async (e) => {
    e.preventDefault();

    // 1. Spam Honeypot Verification
    const honeypot = document.getElementById('website_verify');
    if (honeypot && honeypot.value.trim() !== "") {
      // Robot identified: discard silently
      console.warn("Spam honeypot triggered: Submission dropped.");
      showToast("Message sent successfully.", "success"); // Mimic success to trick bots
      form.reset();
      return;
    }

    // 2. Extract and sanitize inputs
    const nameInput = document.getElementById('form-name');
    const emailInput = document.getElementById('form-email');
    const phoneInput = document.getElementById('form-phone');
    const messageInput = document.getElementById('form-message');

    const name = nameInput.value.trim();
    const email = emailInput.value.trim();
    const phone = phoneInput.value.trim();
    const message = messageInput.value.trim();

    // 3. Strict Input Validations
    if (!name) {
      showToast("Please enter your name.", "error");
      nameInput.focus();
      return;
    }

    if (!email) {
      showToast("Please enter your email address.", "error");
      emailInput.focus();
      return;
    }

    if (!validateEmail(email)) {
      showToast("Please enter a valid email address.", "error");
      emailInput.focus();
      return;
    }

    if (!phone) {
      showToast("Please enter your phone number.", "error");
      phoneInput.focus();
      return;
    }

    if (!validateMalaysianPhone(phone)) {
      showToast("Please enter a valid Malaysian phone number (+601x-xxx or 01x-xxx).", "error");
      phoneInput.focus();
      return;
    }

    if (!message) {
      showToast("Please enter your message.", "error");
      messageInput.focus();
      return;
    }

    // 4. Submission loading states
    const submitBtn = form.querySelector('button[type="submit"]');
    const originalBtnText = submitBtn.innerHTML;
    setFormLoadingState(form, true, submitBtn);

    try {
      // Construct form parameters for standard Apps Script doPost(e) urlencoded trigger
      const params = new URLSearchParams();
      params.append('Name', name);
      params.append('Email', email);
      params.append('Phone', phone);
      params.append('Message', message);

      // Perform asynchronous POST request
      const response = await fetch(GOOGLE_APPS_SCRIPT_URL, {
        method: 'POST',
        mode: 'cors',
        headers: {
          'Content-Type': 'application/x-www-form-urlencoded'
        },
        body: params.toString()
      });

      const result = await response.json();

      if (result.result === 'success') {
        showToast("Message submitted successfully! We will contact you soon.", "success");
        form.reset();
      } else {
        throw new Error(result.error || "Failed to log entry into spreadsheet.");
      }

    } catch (err) {
      console.error("Submission error:", err);
      // Fallback message indicating sheet link placeholder is active
      if (GOOGLE_APPS_SCRIPT_URL.includes("dummy_placeholder")) {
        showToast("Form validated. Please configure your Google Apps Script URL in js/contact.js to activate Sheets logging.", "success");
      } else {
        showToast("Server communication issue. Please try again or reach us via WhatsApp.", "error");
      }
    } finally {
      setFormLoadingState(form, false, submitBtn, originalBtnText);
    }
  });
}

/**
 * Standard RFC 5322 Email Validation regex patterns
 */
function validateEmail(email) {
  const re = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
  return re.test(email);
}

/**
 * Validates Malaysian phone numbers format
 * Valid formats: +601xxxxxxx, 601xxxxxxx, 01xxxxxxx, with optional spaces or dashes
 */
function validateMalaysianPhone(phone) {
  // Strip spaces, parentheses, and hyphens to normalize checking
  const cleanPhone = phone.replace(/[\s\-\(\)]/g, '');
  
  // Malaysia standard formats:
  // Starts with +601, 601, or 01 followed by 7 to 9 digits (total digits check)
  const re = /^(?:\+?6?01)[0-9]{7,9}$/;
  return re.test(cleanPhone);
}

/**
 * Disables/enables inputs and changes action button visual during posting
 */
function setFormLoadingState(form, isLoading, button, originalText = "") {
  const elements = form.querySelectorAll('input, textarea, button');
  elements.forEach(el => {
    el.disabled = isLoading;
  });

  if (isLoading) {
    button.innerHTML = `
      <svg class="animate-spin" style="width: 18px; height: 18px; animation: spin 1s linear infinite;" viewBox="0 0 24 24" fill="none">
        <circle cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4" style="opacity: 0.25;"></circle>
        <path fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
      </svg>
      Sending...
    `;
    button.style.opacity = '0.75';
  } else {
    button.innerHTML = originalText;
    button.style.opacity = '1';
  }
}

/**
 * Displays premium floating UI notification overlay toast
 */
function showToast(message, type = "success") {
  // Create container if not exists on the body DOM
  let container = document.querySelector('.toast-container');
  if (!container) {
    container = document.createElement('div');
    container.className = 'toast-container';
    document.body.appendChild(container);
  }

  // Create toast element
  const toast = document.createElement('div');
  toast.className = `toast ${type}`;
  
  // Custom visual icon (SVG checkmark vs warning)
  const icon = type === "success" 
    ? `<svg fill="none" stroke="currentColor" stroke-width="2.5" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M4.5 12.75l6 6 9-13.5"></path></svg>`
    : `<svg fill="none" stroke="currentColor" stroke-width="2.5" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M12 9v3.75m9-.75a9 9 0 11-18 0 9 9 0 0118 0zm-9 3.75h.008v.008H12v-.008z"></path></svg>`;

  toast.innerHTML = `
    ${icon}
    <div class="toast-message">${message}</div>
  `;

  container.appendChild(toast);

  // Animate removal after 5 seconds
  setTimeout(() => {
    toast.style.animation = "slide-in 0.3s reverse forwards";
    toast.addEventListener('animationend', () => {
      toast.remove();
      // Remove container too if empty to avoid floating empty elements
      if (container.children.length === 0) {
        container.remove();
      }
    });
  }, 4500);
}

// Add simple spinning animation style dynamically
const style = document.createElement('style');
style.textContent = `
@keyframes spin {
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
}
`;
document.head.appendChild(style);
