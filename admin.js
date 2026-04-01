document.addEventListener('DOMContentLoaded', () => {
    const loginPage = document.getElementById('loginPage');
    const dashboard = document.getElementById('adminDashboard');
    const loginForm = document.getElementById('loginForm');
    const projectForm = document.getElementById('projectForm');
    const logoutBtn = document.getElementById('logoutBtn');
    const imageInput = document.getElementById('projectImage');
    const imagePreview = document.getElementById('imagePreview');
    const projectList = document.getElementById('projectList');

    // Simple Authentication Check
    if (sessionStorage.getItem('adminLoggedIn') === 'true') {
        showDashboard();
    } else {
        loginPage.style.display = 'block';
    }

    loginForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const user = document.getElementById('username').value.trim();
        const pass = document.getElementById('password').value.trim();

        console.log('Login attempt:', { user, pass }); // Debugging

        if (user.toLowerCase() === 'admin' && pass === 'admin123') {
            console.log('Login successful!');
            sessionStorage.setItem('adminLoggedIn', 'true');
            showDashboard();
        } else {
            console.error('Login failed: Invalid credentials');
            alert('Invalid credentials! Please check the username and password.');
        }
    });

    logoutBtn.addEventListener('click', () => {
        sessionStorage.removeItem('adminLoggedIn');
        location.reload();
    });

    function showDashboard() {
        loginPage.style.display = 'none';
        dashboard.style.display = 'block';
        loadAdminProjects();
    }

    // Image Preview logic
    imageInput.addEventListener('change', (e) => {
        const file = e.target.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onload = (event) => {
                imagePreview.src = event.target.result;
                imagePreview.style.display = 'block';
            };
            reader.readAsDataURL(file);
        } else {
            imagePreview.style.display = 'none';
        }
    });

    // Add Project logic
    projectForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const title = document.getElementById('projectTitle').value;
        const image = imagePreview.src; // Get base64 from preview
        const description = document.getElementById('projectDesc').value;
        const status = document.getElementById('projectStatus').value;

        const newProject = {
            id: Date.now(),
            title,
            image,
            description,
            status
        };

        let projects = JSON.parse(localStorage.getItem('prabha_projects')) || [];
        projects.unshift(newProject);
        localStorage.setItem('prabha_projects', JSON.stringify(projects));

        console.log('Project added:', newProject);
        alert('Project added successfully!');
        projectForm.reset();
        imagePreview.style.display = 'none';
        loadAdminProjects();
    });

    function loadAdminProjects() {
        const projects = JSON.parse(localStorage.getItem('prabha_projects')) || [];
        projectList.innerHTML = projects.map(p => `
            <li style="display: flex; justify-content: space-between; align-items: center; padding: 10px; background: #fff; margin-bottom: 10px; border-radius: 5px; border: 1px solid #ddd; gap: 15px;">
                <div style="display: flex; align-items: center; gap: 15px;">
                    <img src="${p.image}" alt="${p.title}" style="width: 60px; height: 60px; object-fit: cover; border-radius: 5px; border: 1px solid #eee;">
                    <div>
                        <strong style="display: block; color: var(--primary-blue);">${p.title}</strong>
                        <span style="font-size: 0.85rem; color: var(--medium-gray);">${p.status}</span>
                    </div>
                </div>
                <button onclick="deleteProject(${p.id})" style="background: #ef4444; color: white; border: none; padding: 6px 12px; border-radius: 4px; cursor: pointer; font-weight: 600; transition: 0.2s;">Delete</button>
            </li>
        `).join('');
    }

    window.deleteProject = (id) => {
        if (confirm('Are you sure you want to delete this project?')) {
            let projects = JSON.parse(localStorage.getItem('prabha_projects')) || [];
            projects = projects.filter(p => p.id !== id);
            localStorage.setItem('prabha_projects', JSON.stringify(projects));
            loadAdminProjects();
        }
    };
});
