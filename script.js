// DATA (10 Dummy Users)
const users = [
    { name: "Amit Sharma", email: "amit@gmail.com"},
    { name: "shruti singh", email: "shurti@gmail.com"},
    { name: "Rahul Verma", email: "rahul@gmail.com"},
    { name: "Aman Gupta", email: "aman@gmail.com"},
    { name: "Riya Patel", email: "riya@gmail.com"},
    { name: "Neha Khanna", email: "neha@gmail.com"},
    { name: "Suresh Kumar", email: "suresh@gmail.com"},
    { name: "Karan Malik", email: "karan@gmail.com"},
    { name: "Deepak Singh", email: "deepak@gmail.com"},
    { name: "Rohit Roy", email: "rohit@gmail.com"}
];

// DOM ELEMENTS
const searchIcon = document.getElementById('searchIcon');
const searchInput = document.getElementById('searchInput');
const userList = document.getElementById('userList');
const noResults = document.getElementById('noResults');
const clearBtn = document.getElementById('clearBtn');

// Initial Render
renderUsers(users);

searchInput.addEventListener('input', (e) => {
    const searchTerm = e.target.value.toLowerCase();

    // Toggle Clear Button / Search Icon
    if(searchTerm.length > 0) {
        clearBtn.style.display = 'flex';
        searchIcon.style.display = 'none';
    } else {
        clearBtn.style.display = 'none';
        searchIcon.style.display = 'block';
    }
    filterUsers(searchTerm);
});

  clearBtn.addEventListener('click', () => { 
    searchInput.value = '';
    clearBtn.style.display = 'none';
    searchIcon.style.display = 'block';
    renderUsers(users);
    searchInput.focus();
  });

//   Filter Logic
function filterUsers(term) {
    const filteredUsers = users.filter(user => 
        user.name.toLowerCase().includes(term) || 
        user.email.toLowerCase().includes(term)
    );
   
    if(filteredUsers.length === 0) {
        userList.innerHTML = '';
        noResults.style.display = 'block';
    } else {
        noResults.style.display = 'none';
        renderUsers(filteredUsers, term);
    }
}

// Render Function
function renderUsers(data, highlightTerm = '') {
    userList.innerHTML = '';

    data.forEach(user => {
        const li = document.createElement('li');
        li.className = 'user-term';

        // Using Regex to replace matched text with <span class='highlight'>
        const nameHTML = highlightText(user.name, highlightTerm);
        const emailHTML = highlightText(user.email, highlightTerm);
        const initial = user.name.charAt(0);

        li.innerHTML = `
            <div class="avatar">${initial}</div>
            <div class="user-info">
                <h4>${nameHTML}</h4>
                <p>${emailHTML}</p>
            </div>
        `;
        userList.appendChild(li);
    });
}
    
// Helper function for Highlighting
function highlightText(text, term) {
    if(!term) return text;
    const regex = new RegExp(`(${term})`, 'gi');
    return text.replace(regex, `<span class="highlight">$1</span>`);
}


