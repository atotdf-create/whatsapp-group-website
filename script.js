// Developed by TDF Tech
// WhatsApp Group Website - Interactive Script

let admin = null;
let members = [];

// Function to handle add member button click
function addMember() {
    const name = prompt("Enter member's name:");
    if (name) {
        members.push({ name });
        updateMemberList();
        alert(`${name} has been added to the group!`);
    }
}

// Function to handle delete member button click
function deleteMember() {
    const name = prompt("Enter member's name to delete:");
    if (name) {
        const index = members.findIndex(m => m.name.toLowerCase() === name.toLowerCase());
        if (index !== -1) {
            members.splice(index, 1);
            updateMemberList();
            alert(`${name} has been removed from the group.`);
        } else {
            alert(`Member "${name}" not found.`);
        }
    }
}

// Function to handle update settings button click
function updateSettings() {
    const newAdmin = prompt("Enter new admin's name:");
    if (newAdmin) {
        admin = { name: newAdmin };
        updateAdminList();
        alert(`${newAdmin} is now the admin!`);
    }
}

// Function to handle member list update
function updateMemberList() {
    const memberList = document.getElementById('member-list');
    // Keep admin at top
    let html = '';
    if (admin) {
        html += `<li><strong>👑 Admin: ${admin.name}</strong></li>`;
    } else {
        html += `<li>Admin: None</li>`;
    }
    members.forEach(member => {
        html += `<li>👤 ${member.name}</li>`;
    });
    memberList.innerHTML = html;
}

// Function to handle admin list update
function updateAdminList() {
    updateMemberList();
}

// Initialize on page load
document.addEventListener('DOMContentLoaded', () => {
    updateMemberList();
    console.log('WhatsApp Group Website loaded - Powered by TDF Tech');
});
