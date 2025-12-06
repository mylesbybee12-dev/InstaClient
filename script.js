// Dummy Data - Instagram Prospects
const leadsData = [
    {
        id: 1,
        name: 'Sarah Johnson',
        email: '@sarahj_lifestyle',
        company: 'Frat Tag',
        status: 'Messaged',
        value: '24.3k'
    },
    {
        id: 2,
        name: 'Michael Chen',
        email: '@mikechen_fit',
        company: 'College Athlete',
        status: 'Replied',
        value: '18.7k'
    },
    {
        id: 3,
        name: 'Emily Rodriguez',
        email: '@emilyrodriguez',
        company: 'D2D Rep',
        status: 'Interested',
        value: '42.1k'
    },
    {
        id: 4,
        name: 'David Kim',
        email: '@davidkim_daily',
        company: 'Frat Tag',
        status: 'Opened',
        value: '15.2k'
    },
    {
        id: 5,
        name: 'Jessica Brown',
        email: '@jessbrown_wellness',
        company: 'College Athlete',
        status: 'Interested',
        value: '31.5k'
    },
    {
        id: 6,
        name: 'Robert Martinez',
        email: '@rob_martinez',
        company: 'D2D Rep',
        status: 'Messaged',
        value: '9.8k'
    },
    {
        id: 7,
        name: 'Amanda Lee',
        email: '@amandalee_beauty',
        company: 'Influencer',
        status: 'Opened',
        value: '27.6k'
    },
    {
        id: 8,
        name: 'Tyler Brooks',
        email: '@tylerbrooks_',
        company: 'Frat Tag',
        status: 'Messaged',
        value: '12.4k'
    },
    {
        id: 9,
        name: 'Ashley Williams',
        email: '@ashwilliams_fit',
        company: 'College Athlete',
        status: 'Replied',
        value: '33.8k'
    },
    {
        id: 10,
        name: 'Marcus Thompson',
        email: '@marcust_sales',
        company: 'D2D Rep',
        status: 'Interested',
        value: '8.2k'
    },
    {
        id: 11,
        name: 'Olivia Davis',
        email: '@oliviadavis_',
        company: 'Influencer',
        status: 'Messaged',
        value: '56.7k'
    },
    {
        id: 12,
        name: 'Brandon Taylor',
        email: '@btaylor_fitness',
        company: 'College Athlete',
        status: 'Opened',
        value: '21.3k'
    },
    {
        id: 13,
        name: 'Sophia Anderson',
        email: '@sophiaa_lifestyle',
        company: 'Frat Tag',
        status: 'Replied',
        value: '19.6k'
    },
    {
        id: 14,
        name: 'Jake Morrison',
        email: '@jakemorrison',
        company: 'D2D Rep',
        status: 'Interested',
        value: '14.9k'
    },
    {
        id: 15,
        name: 'Mia Garcia',
        email: '@miagarcia_beauty',
        company: 'Influencer',
        status: 'Messaged',
        value: '67.2k'
    },
    {
        id: 16,
        name: 'Chris Evans',
        email: '@chrisevans_athlete',
        company: 'College Athlete',
        status: 'Opened',
        value: '28.5k'
    },
    {
        id: 17,
        name: 'Isabella Clark',
        email: '@bellaclark_',
        company: 'Frat Tag',
        status: 'Replied',
        value: '16.8k'
    },
    {
        id: 18,
        name: 'Jordan Smith',
        email: '@jordansmith_sales',
        company: 'D2D Rep',
        status: 'Messaged',
        value: '11.3k'
    },
    {
        id: 19,
        name: 'Emma Wilson',
        email: '@emmawilson_daily',
        company: 'Influencer',
        status: 'Interested',
        value: '44.9k'
    },
    {
        id: 20,
        name: 'Ryan Martinez',
        email: '@ryanm_sports',
        company: 'College Athlete',
        status: 'Opened',
        value: '22.7k'
    },
    {
        id: 21,
        name: 'Ava Thomas',
        email: '@avathomas_',
        company: 'Frat Tag',
        status: 'Messaged',
        value: '13.5k'
    },
    {
        id: 22,
        name: 'Nathan Lee',
        email: '@nathanlee_hustle',
        company: 'D2D Rep',
        status: 'Replied',
        value: '17.2k'
    },
    {
        id: 23,
        name: 'Grace Parker',
        email: '@graceparker_life',
        company: 'Influencer',
        status: 'Interested',
        value: '52.3k'
    },
    {
        id: 24,
        name: 'Ethan Cooper',
        email: '@ethancooper_fit',
        company: 'College Athlete',
        status: 'Messaged',
        value: '25.1k'
    },
    {
        id: 25,
        name: 'Chloe Robinson',
        email: '@chloerobinson_',
        company: 'Frat Tag',
        status: 'Opened',
        value: '18.9k'
    }
];

const tasksData = [
    {
        id: 1,
        text: 'Reply to @sarahj_lifestyle DM',
        completed: false
    },
    {
        id: 2,
        text: 'Send recruiting message to @mikechen_fit',
        completed: false
    },
    {
        id: 3,
        text: 'Schedule call with Emily Rodriguez',
        completed: true
    },
    {
        id: 4,
        text: 'Follow up with Jessica Brown on opportunity',
        completed: false
    },
    {
        id: 5,
        text: 'Update prospect list with new leads',
        completed: true
    },
    {
        id: 6,
        text: 'Send follow-up to @amandalee_beauty',
        completed: false
    }
];

// Login Page Logic
if (document.getElementById('loginForm')) {
    const loginForm = document.getElementById('loginForm');
    const errorMessage = document.getElementById('errorMessage');

    loginForm.addEventListener('submit', function(e) {
        e.preventDefault();

        const email = document.getElementById('email').value.trim();
        const password = document.getElementById('password').value.trim();

        // Simple validation - just check if both fields have values
        if (email && password) {
            // Redirect to dashboard
            window.location.href = 'dashboard.html';
        } else {
            // Show error message
            errorMessage.classList.remove('hidden');
            setTimeout(() => {
                errorMessage.classList.add('hidden');
            }, 3000);
        }
    });
}

// Signup Page Logic
if (document.getElementById('signupForm')) {
    const signupForm = document.getElementById('signupForm');
    const errorMessage = document.getElementById('errorMessage');

    signupForm.addEventListener('submit', function(e) {
        e.preventDefault();

        const fullName = document.getElementById('fullName').value.trim();
        const email = document.getElementById('email').value.trim();
        const instagram = document.getElementById('instagram').value.trim();
        const password = document.getElementById('password').value.trim();
        const confirmPassword = document.getElementById('confirmPassword').value.trim();

        // Simple validation
        if (!fullName || !email || !instagram || !password || !confirmPassword) {
            errorMessage.textContent = 'Please fill in all fields';
            errorMessage.classList.remove('hidden');
            setTimeout(() => {
                errorMessage.classList.add('hidden');
            }, 3000);
            return;
        }

        if (password !== confirmPassword) {
            errorMessage.textContent = 'Passwords do not match';
            errorMessage.classList.remove('hidden');
            setTimeout(() => {
                errorMessage.classList.add('hidden');
            }, 3000);
            return;
        }

        // Redirect to dashboard
        window.location.href = 'dashboard.html';
    });
}

// Dashboard Page Logic
if (document.getElementById('leadsTableBody')) {
    // Populate Leads Table
    function renderLeadsTable() {
        const tableBody = document.getElementById('leadsTableBody');
        if (!tableBody) return;

        tableBody.innerHTML = '';

        // Check if this is the prospects page (has Actions column)
        const table = document.querySelector('.leads-table');
        const headerCount = table ? table.querySelectorAll('thead th').length : 5;
        const hasActionsColumn = headerCount === 6;

        leadsData.forEach(lead => {
            const row = document.createElement('tr');

            // Build cells individually
            const nameCell = document.createElement('td');
            nameCell.setAttribute('data-label', 'Name');
            nameCell.style.fontWeight = '500';
            nameCell.style.color = '#36494e';
            nameCell.textContent = lead.name;

            const emailCell = document.createElement('td');
            emailCell.setAttribute('data-label', 'Instagram Handle');
            emailCell.style.color = '#7ea0b7';
            emailCell.style.fontWeight = '500';

            // Create clickable Instagram link
            const instagramLink = document.createElement('a');
            instagramLink.href = `https://instagram.com/${lead.email.replace('@', '')}`;
            instagramLink.target = '_blank';
            instagramLink.rel = 'noopener noreferrer';
            instagramLink.textContent = lead.email;
            instagramLink.style.color = '#7ea0b7';
            instagramLink.style.textDecoration = 'none';
            instagramLink.style.fontWeight = '500';
            instagramLink.onmouseover = function() {
                this.style.textDecoration = 'underline';
            };
            instagramLink.onmouseout = function() {
                this.style.textDecoration = 'none';
            };

            emailCell.appendChild(instagramLink);

            const companyCell = document.createElement('td');
            companyCell.setAttribute('data-label', 'Source');
            companyCell.style.color = '#36494e';
            companyCell.textContent = lead.company;

            const statusCell = document.createElement('td');
            statusCell.setAttribute('data-label', 'Status');
            const statusBadge = document.createElement('span');
            statusBadge.className = `status-badge status-${lead.status.toLowerCase().replace(' ', '-')}`;
            statusBadge.textContent = lead.status;
            statusCell.appendChild(statusBadge);

            const valueCell = document.createElement('td');
            valueCell.setAttribute('data-label', 'Followers');
            valueCell.style.fontWeight = '600';
            valueCell.style.color = '#36494e';
            valueCell.textContent = lead.value;

            // Append cells in order
            row.appendChild(nameCell);
            row.appendChild(emailCell);
            row.appendChild(companyCell);
            row.appendChild(statusCell);
            row.appendChild(valueCell);

            // Add actions cell if needed
            if (hasActionsColumn) {
                const actionsCell = document.createElement('td');
                actionsCell.setAttribute('data-label', 'Actions');
                const editBtn = document.createElement('button');
                editBtn.textContent = 'Edit';
                editBtn.style.cssText = 'color: #7ea0b7; text-decoration: underline; background: none; border: none; cursor: pointer; font-size: 0.875rem; font-weight: 500; margin-right: 0.5rem;';
                editBtn.onclick = () => editLead(lead.id);

                const deleteBtn = document.createElement('button');
                deleteBtn.textContent = 'Delete';
                deleteBtn.style.cssText = 'color: #ef4444; text-decoration: underline; background: none; border: none; cursor: pointer; font-size: 0.875rem; font-weight: 500;';
                deleteBtn.onclick = () => deleteLead(lead.id);

                actionsCell.appendChild(editBtn);
                actionsCell.appendChild(deleteBtn);
                row.appendChild(actionsCell);
            }

            // Debug: log the number of cells
            console.log(`Row for ${lead.name}: ${row.children.length} cells`);

            tableBody.appendChild(row);
        });
    }

    // Populate Tasks List
    function renderTasksList() {
        const tasksList = document.getElementById('tasksList');
        tasksList.innerHTML = '';

        tasksData.forEach(task => {
            const taskItem = document.createElement('div');
            taskItem.className = `task-item ${task.completed ? 'completed' : ''}`;
            taskItem.innerHTML = `
                <input
                    type="checkbox"
                    class="task-checkbox"
                    ${task.completed ? 'checked' : ''}
                    onchange="toggleTask(${task.id})"
                >
                <span class="task-text">${task.text}</span>
            `;
            tasksList.appendChild(taskItem);
        });
    }

    // Initialize Dashboard
    renderLeadsTable();
    renderTasksList();
}

// Toggle Task Completion
function toggleTask(taskId) {
    const task = tasksData.find(t => t.id === taskId);
    if (task) {
        task.completed = !task.completed;
        renderTasksList();
    }
}

// Modal Functions
function openAddLeadModal() {
    document.getElementById('addLeadModal').classList.remove('hidden');
}

function closeAddLeadModal() {
    document.getElementById('addLeadModal').classList.add('hidden');
    document.getElementById('addLeadForm').reset();
}

// Add Lead Form Submission
if (document.getElementById('addLeadForm')) {
    document.getElementById('addLeadForm').addEventListener('submit', function(e) {
        e.preventDefault();

        // Get form values
        const newLead = {
            id: leadsData.length + 1,
            name: document.getElementById('leadName').value,
            email: document.getElementById('leadEmail').value,
            company: document.getElementById('leadCompany').value,
            status: document.getElementById('leadStatus').value,
            value: document.getElementById('leadValue').value
        };

        // Add to leads array
        leadsData.push(newLead);

        // Re-render table
        renderLeadsTable();

        // Close modal
        closeAddLeadModal();

        // Show success (optional - could add a toast notification)
        alert('Prospect added successfully!');
    });
}

// Edit Lead Function
function editLead(leadId) {
    const lead = leadsData.find(l => l.id === leadId);
    if (lead) {
        alert(`Edit feature coming soon for: ${lead.name}`);
        // You can implement actual edit functionality here
    }
}

// Delete Lead Function
function deleteLead(leadId) {
    if (confirm('Are you sure you want to delete this prospect?')) {
        const index = leadsData.findIndex(l => l.id === leadId);
        if (index !== -1) {
            leadsData.splice(index, 1);
            renderLeadsTable();
        }
    }
}

// Logout Function
function logout() {
    window.location.href = 'index.html';
}

// Close modal on Escape key
document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') {
        const modal = document.getElementById('addLeadModal');
        if (modal && !modal.classList.contains('hidden')) {
            closeAddLeadModal();
        }
    }
});
