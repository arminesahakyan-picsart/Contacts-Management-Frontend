// API Base URL
const API_URL = 'http://localhost:3000/api';

// Get token from localStorage
const getToken = () => localStorage.getItem('token');

// Get user from localStorage
const getUser = () => {
    const user = localStorage.getItem('user');
    return user ? JSON.parse(user) : null;
};

// Save auth data
const saveAuth = (data) => {
    localStorage.setItem('token', data.token);
    localStorage.setItem('user', JSON.stringify(data));
};

// Clear auth data
const clearAuth = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
};

// Check if user is authenticated
const isAuthenticated = () => {
    return !!getToken();
};

// API fetch wrapper with authentication
const apiFetch = async (endpoint, options = {}) => {
    const token = getToken();
    
    const config = {
        headers: {
            'Content-Type': 'application/json',
            ...(token && { 'Authorization': `Bearer ${token}` })
        },
        ...options
    };

    try {
        const response = await fetch(`${API_URL}${endpoint}`, config);
        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.message || data.errors?.[0]?.msg || 'Request failed');
        }

        return data;
    } catch (error) {
        throw error;
    }
};

// Auth API
const authAPI = {
    register: async (userData) => {
        const data = await apiFetch('/auth/register', {
            method: 'POST',
            body: JSON.stringify(userData)
        });
        saveAuth(data.data);
        return data;
    },

    login: async (credentials) => {
        const data = await apiFetch('/auth/login', {
            method: 'POST',
            body: JSON.stringify(credentials)
        });
        saveAuth(data.data);
        return data;
    },

    logout: () => {
        clearAuth();
        window.location.href = 'index.html';
    }
};

// Contacts API
const contactsAPI = {
    getAll: async () => {
        return await apiFetch('/contacts');
    },

    getOne: async (id) => {
        return await apiFetch(`/contacts/${id}`);
    },

    create: async (contactData) => {
        return await apiFetch('/contacts', {
            method: 'POST',
            body: JSON.stringify(contactData)
        });
    },

    update: async (id, contactData) => {
        return await apiFetch(`/contacts/${id}`, {
            method: 'PUT',
            body: JSON.stringify(contactData)
        });
    },

    delete: async (id) => {
        return await apiFetch(`/contacts/${id}`, {
            method: 'DELETE'
        });
    }
};
