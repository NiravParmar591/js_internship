const prompt = require("prompt-sync")();

const contacts = [];
const phoneNumsSet = new Set();
let idCount = 1;

function addContact(name, phone, email) {
    if (!name || !phone || !email) {
        console.log("Provide a requried fileds");
        return;
    }

    if (phoneNumsSet.has(phone)) {
        console.log("Contact already exists!");
        return;
    }

    phoneNumsSet.add(phone);
    contacts.push({ id: idCount++, name, phone, email });
    console.log("Contact added successfully");
}

function searchContact(id) {
    return contacts.find(contact => contact.id === id) || null;
}

function updateContact(id, name, phone, email) {
    const contact = searchContact(id);
    if (!contact) {
        console.log("Contact not found");
        return;
    }

    if (phone !== undefined && phone !== contact.phone && phoneNumsSet.has(phone)) {
        console.log("Choose diff phone. Contact already exists!");
        return;
    }

    if (phone !== undefined && phone !== contact.phone) {
        phoneNumsSet.delete(contact.phone);
        phoneNumsSet.add(phone);
    }

    contact.phone = phone ?? contact.phone;
    contact.name = name ?? contact.name;
    contact.email = email ?? contact.email;
    console.log("Contact updated successfully");
}

function deleteContact(id) {
    const contact = searchContact(id);
    if (!contact) {
        console.log("Contact not found");
        return;
    }

    contacts.splice(contacts.indexOf(contact), 1);
    console.log("Contact deleted successfully");
}

function listoutContacts() {
    if (contacts.length === 0) {
        console.log("No contacts available to display");
        return;
    }
    console.table(contacts);
}

let choice;

while (choice !== 6) {
    console.log(`
    ===== CONTACT BOOK =====
    1. Add Contact
    2. Search Contact
    3. Update Contact
    4. Delete Contact
    5. List All Contacts
    6. Exit
    `);

    choice = Number(prompt("Enter your choice: "));

    if (choice === 1) {
        const name = prompt("Enter name: ").trim();
        const phone = prompt("Enter phone: ").trim();
        const email = prompt("Enter email: ").trim();

        addContact(name, phone, email);
    }
    else if (choice === 2) {
        const id = Number(prompt("Enter contact ID: "));
        const student = searchContact(id);
        if (!student) {
            console.log("Studnet not found");
            continue;
        }
        console.table(student);
    }
    else if (choice === 3) {
        const id = Number(prompt("Enter contact ID: "));

        const name = prompt("Enter new name (leave empty to skip): ").trim();
        const phone = prompt("Enter new phone (leave empty to skip): ").trim();
        const email = prompt("Enter new email (leave empty to skip): ").trim();

        updateContact(id, name || undefined, phone || undefined, email || undefined);
    }
    else if (choice === 4) {
        const id = Number(prompt("Enter contact ID: "));
        deleteContact(id);
    }
    else if (choice === 5) {
        listoutContacts();
    }
    else if (choice === 6) {
        console.log("Exiting Contact Book...");
        break;
    }
    else {
        console.log("Invalid choice! Please try again.");
    }
}