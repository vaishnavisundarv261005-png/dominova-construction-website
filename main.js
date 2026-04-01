document.addEventListener('DOMContentLoaded', () => {
    // Loader
    const loader = document.getElementById('loader');
    if (loader) {
        window.addEventListener('load', () => {
            loader.style.opacity = '0';
            setTimeout(() => loader.style.display = 'none', 500);
        });
    }

    // Navbar Scroll Effect
    const nav = document.querySelector('nav');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            nav.classList.add('scrolled');
        } else {
            nav.classList.remove('scrolled');
        }
    });

    // Mobile Menu Toggle (To be implemented)
    const hamburger = document.querySelector('.hamburger');
    if (hamburger) {
        hamburger.addEventListener('click', () => {
            // Toggle menu logic
        });
    }

    // Smooth Scrolling
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            const target = document.querySelector(targetId);
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth'
                });
            }
        });
    });

    // Scroll-to-top button
    const backToTop = document.createElement('button');
    backToTop.innerHTML = '↑';
    backToTop.className = 'back-to-top';
    document.body.appendChild(backToTop);

    window.addEventListener('scroll', () => {
        if (window.scrollY > 500) {
            backToTop.classList.add('visible');
        } else {
            backToTop.classList.remove('visible');
        }
    });

    backToTop.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    // Animate Counters (if any)
    const counters = document.querySelectorAll('.counter');
    if (counters.length > 0) {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const target = +entry.target.getAttribute('data-target');
                    let count = 0;
                    const updateCount = () => {
                        const increment = target / 100;
                        if (count < target) {
                            count += increment;
                            entry.target.innerText = Math.ceil(count);
                            setTimeout(updateCount, 20);
                        } else {
                            entry.target.innerText = target;
                        }
                    };
                    updateCount();
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.5 }); // Adjusted threshold

        counters.forEach(counter => observer.observe(counter));
    }

    // Scroll Reveal Intersection Observer
    const revealElements = document.querySelectorAll('.reveal, .reveal-left, .reveal-right');
    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                revealObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1 });

    revealElements.forEach(el => revealObserver.observe(el));

    // Dynamic Project Rendering Logic
    initProjects();
});

function initProjects() {
    const defaultProjects = [
        {
            id: 1,
            title: "Villa, Madampakkam",
            status: "Completed",
            description: "Elegant 3BHK completed with premium finishes",
            image: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=800&q=80"
        },
        {
            id: 2,
            title: "Residential Complex",
            status: "Ongoing",
            description: "Steel frame structure with modern facade",
            image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=800&q=80"
        },
        {
            id: 3,
            title: "New Housing Units",
            status: "Ongoing",
            description: "Foundations & plumbing in progress",
            image: "https://images.unsplash.com/photo-1503387762-592dee58c460?auto=format&fit=crop&w=800&q=80"
        }
    ];

    let projects = JSON.parse(localStorage.getItem('prabha_projects'));
    if (!projects) {
        projects = defaultProjects;
        localStorage.setItem('prabha_projects', JSON.stringify(projects));
    }

    renderProjects(projects);
}

function renderProjects(projects) {
    const projectContainers = document.querySelectorAll('.project-grid');
    projectContainers.forEach(container => {
        const isLimited = container.hasAttribute('data-limit');
        const projectsToShow = isLimited ? projects.slice(0, 3) : projects;
        
        container.innerHTML = projectsToShow.map(project => `
            <div class="project-card" data-status="${project.status.toLowerCase()}">
                <div class="project-img">
                    <img src="${project.image}" alt="${project.title}">
                    <div class="project-overlay">
                        <span class="status-badge">${project.status}</span>
                    </div>
                </div>
                <div class="project-info">
                    <h3>${project.title}</h3>
                    <p>${project.description}</p>
                    <a href="projects.html" class="read-more">View Details →</a>
                </div>
            </div>
        `).join('');
    });
}
