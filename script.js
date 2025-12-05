const API_URL = 'http://localhost:3000/contacts';

const nameInput = document.getElementById('nameInput');
const phoneInput = document.getElementById('phoneInput');
const contactIdInput = document.getElementById('contactId');
const saveBtn = document.getElementById('saveBtn');
const contactList = document.getElementById('contactList');
const searchInput = document.getElementById('searchInput');
const errorMsg = document.getElementById('errorMessage');


async function fetchContacts(query = '') {
    try {
       
        const url = query 
            ? `${API_URL}?q=${query}` 
            : API_URL;

        const response = await fetch(url);
        if (!response.ok) throw new Error('Failed to fetch data');
        
        const contacts = await response.json();
        renderContacts(contacts);
        clearError();
    } catch (error) {
        showError(error.message);
    }
}


function renderContacts(contacts) {
    contactList.innerHTML = ''; 
    contacts.forEach(contact => {
        const div = document.createElement('div');
        div.className = 'contact-card';
        div.innerHTML = `
            <div class="info">
                <strong>${contact.name}</strong><br>
                <span>${contact.phone}</span>
            </div>
            <div class="actions">
                <button class="btn-edit" onclick="editContact('${contact.id}', '${contact.name}', '${contact.phone}')">Edit</button>
                <button class="btn-delete" onclick="deleteContact('${contact.id}')">Delete</button>
            </div>
        `;
        contactList.appendChild(div);
    });
}


saveBtn.addEventListener('click', async () => {
    const name = nameInput.value;
    const phone = phoneInput.value;
    const id = contactIdInput.value;

    if (!name || !phone) {
        showError("Please fill in all fields.");
        return;
    }

    const contactData = { name, phone };

    try {
        if (id) {
            
            await fetch(`${API_URL}/${id}`, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(contactData)
            });
        } else {
            
            await fetch(API_URL, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(contactData)
            });
        }
        
        resetForm();
        fetchContacts(); 
    } catch (error) {
        showError("Error saving contact.");
    }
});


async function deleteContact(id) {
    if(!confirm("Are you sure?")) return;
    
    try {
        await fetch(`${API_URL}/${id}`, { method: 'DELETE' });
        fetchContacts();
    } catch (error) {
        showError("Error deleting contact.");
    }
}


window.editContact = (id, name, phone) => {
    contactIdInput.value = id;
    nameInput.value = name;
    phoneInput.value = phone;
    saveBtn.textContent = "Update Contact";
    saveBtn.style.backgroundColor = "#ffc107"; 
    saveBtn.style.color = "black";
};


searchInput.addEventListener('input', (e) => {
    fetchContacts(e.target.value);
});


function resetForm() {
    nameInput.value = '';
    phoneInput.value = '';
    contactIdInput.value = '';
    saveBtn.textContent = "Add Contact";
    saveBtn.style.backgroundColor = "#28a745";
    saveBtn.style.color = "white";
    clearError();
}

function showError(msg) {
    errorMsg.textContent = msg;
    errorMsg.classList.remove('hidden');
}

function clearError() {
    errorMsg.classList.add('hidden');
}


fetchContacts();