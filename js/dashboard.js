// Check if user is authenticated
if (!isAuthenticated()) {
    window.location.href = 'index.html';
}

// State
let contacts = [];
let editingContactId = null;

// DOM Elements
const welcomeMessage = document.getElementById('welcomeMessage');
const logoutBtn = document.getElementById('logoutBtn');
const addContactBtn = document.getElementById('addContactBtn');
const contactFormContainer = document.getElementById('contactFormContainer');
const contactForm = document.getElementById('contactForm');
const cancelBtn = document.getElementById('cancelBtn');
const contactsList = document.getElementById('contactsList');
const emptyState = document.getElementById('emptyState');
const loadingState = document.getElementById('loadingState');
const errorMessage = document.getElementById('errorMessage');
const formError = document.getElementById('formError');
const formTitle = document.getElementById('formTitle');
const submitBtn = document.getElementById('submitBtn');

// Initialize
const init = () => {
    const user = getUser();
    if (user) {
        welcomeMessage.textContent = `Welcome back, ${user.name}!`;
    }
    fetchContacts();
};

// Show/Hide elements
const showElement = (element) => element.style.display = 'block';
const hideElement = (element) => element.style.display = 'none';

// Show error
const showError = (element, message) => {
    element.textContent = message;
    showElement(element);
};

const hideError = (element) => {
    hideElement(element);
};

// Set button loading
const setButtonLoading = (button, isLoading, loadingText = 'Loading...') => {
    if (isLoading) {
        button.disabled = true;
        button.dataset.originalText = button.textContent;
        button.textContent = loadingText;
    } else {
        button.disabled = false;
        button.textContent = button.dataset.originalText;
    }
};

// Fetch contacts
const fetchContacts = async () => {
    try {
        hideError(errorMessage);
        showElement(loadingState);
        hideElement(contactsList);
        hideElement(emptyState);

        const response = await contactsAPI.getAll();
        contacts = response.data;

        hideElement(loadingState);

        if (contacts.length === 0) {
            showElement(emptyState);
        } else {
            renderContacts();
        }
    } catch (error) {
        hideElement(loadingState);
        showError(errorMessage, error.message);
    }
};

// Render contacts
const renderContacts = () => {
    contactsList.innerHTML = contacts.map(contact => createContactCard(contact)).join('');
    showElement(contactsList);
    hideElement(emptyState);
    
    // Add event listeners
    attachContactEventListeners();
};

// Create contact card HTML
const createContactCard = (contact) => {
    return `
        <div class="contact-card" data-id="${contact._id}">
            <div class="contact-card-header">
                <div class="contact-avatar">
                    ${contact.name.charAt(0).toUpperCase()}
                </div>
                <div class="contact-info">
                    <h3 class="contact-name">${escapeHtml(contact.name)}</h3>
                    ${contact.email ? `<a href="mailto:${escapeHtml(contact.email)}" class="contact-email">${escapeHtml(contact.email)}</a>` : ''}
                </div>
            </div>

            <div class="contact-card-body">
                ${contact.phone ? `
                    <div class="contact-detail">
                        <span class="detail-icon">📞</span>
                        <a href="tel:${escapeHtml(contact.phone)}">${escapeHtml(contact.phone)}</a>
                    </div>
                ` : ''}
                ${contact.address ? `
                    <div class="contact-detail">
                        <span class="detail-icon">📍</span>
                        <span>${escapeHtml(contact.address)}</span>
                    </div>
                ` : ''}
            </div>

            <div class="contact-card-actions">
                <button class="btn btn-sm btn-edit" data-action="edit" data-id="${contact._id}">
                    Edit
                </button>
                <button class="btn btn-sm btn-delete" data-action="delete" data-id="${contact._id}">
                    Delete
                </button>
            </div>
        </div>
    `;
};

// Escape HTML to prevent XSS
const escapeHtml = (text) => {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
};

// Attach event listeners to contact cards
const attachContactEventListeners = () => {
    document.querySelectorAll('[data-action="edit"]').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const id = e.target.dataset.id;
            const contact = contacts.find(c => c._id === id);
            if (contact) editContact(contact);
        });
    });

    document.querySelectorAll('[data-action="delete"]').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const id = e.target.dataset.id;
            deleteContact(id);
        });
    });
};

// Show contact form
const showContactForm = () => {
    showElement(contactFormContainer);
    addContactBtn.textContent = 'Cancel';
    window.scrollTo({ top: 0, behavior: 'smooth' });
};

const hideContactForm = () => {
    hideElement(contactFormContainer);
    addContactBtn.textContent = '+ Add New Contact';
    resetForm();
};

// Reset form
const resetForm = () => {
    contactForm.reset();
    document.getElementById('contactId').value = '';
    editingContactId = null;
    formTitle.textContent = 'Add New Contact';
    submitBtn.textContent = 'Add Contact';
    hideError(formError);
};

// Edit contact
const editContact = (contact) => {
    editingContactId = contact._id;
    document.getElementById('contactId').value = contact._id;
    document.getElementById('contactName').value = contact.name;
    document.getElementById('contactEmail').value = contact.email || '';
    document.getElementById('contactPhone').value = contact.phone || '';
    document.getElementById('contactAddress').value = contact.address || '';
    
    formTitle.textContent = 'Edit Contact';
    submitBtn.textContent = 'Update Contact';
    
    showContactForm();
};

// Delete contact
const deleteContact = async (id) => {
    if (!confirm('Are you sure you want to delete this contact?')) {
        return;
    }

    try {
        await contactsAPI.delete(id);
        contacts = contacts.filter(c => c._id !== id);
        
        if (contacts.length === 0) {
            hideElement(contactsList);
            showElement(emptyState);
        } else {
            renderContacts();
        }
    } catch (error) {
        showError(errorMessage, error.message);
    }
};

// Event Listeners
logoutBtn.addEventListener('click', () => {
    authAPI.logout();
});

addContactBtn.addEventListener('click', () => {
    if (contactFormContainer.style.display === 'none' || !contactFormContainer.style.display) {
        showContactForm();
    } else {
        hideContactForm();
    }
});

cancelBtn.addEventListener('click', () => {
    hideContactForm();
});

contactForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    hideError(formError);

    const formData = {
        name: document.getElementById('contactName').value.trim(),
        email: document.getElementById('contactEmail').value.trim(),
        phone: document.getElementById('contactPhone').value.trim(),
        address: document.getElementById('contactAddress').value.trim()
    };

    try {
        setButtonLoading(submitBtn, true, editingContactId ? 'Updating...' : 'Adding...');

        if (editingContactId) {
            // Update contact
            const response = await contactsAPI.update(editingContactId, formData);
            const index = contacts.findIndex(c => c._id === editingContactId);
            if (index !== -1) {
                contacts[index] = response.data;
            }
        } else {
            // Create contact
            const response = await contactsAPI.create(formData);
            contacts.unshift(response.data);
        }

        renderContacts();
        hideContactForm();
    } catch (error) {
        showError(formError, error.message);
        setButtonLoading(submitBtn, false);
    }
});

// Initialize app
init();
