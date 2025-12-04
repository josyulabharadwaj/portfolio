// Portfolio Website Main JavaScript
// Author: Bharadwaj Josyula
// Features: Neural network background, interactive charts, smooth animations

class PortfolioApp {
    constructor() {
        this.skillsChart = null;
        this.projectsCarousel = null;
        this.neuralNetwork = null;
        this.init();
    }

    init() {
        this.setupEventListeners();
        this.initNeuralNetwork();
        this.initSkillsChart();
        this.initProjectCarousel();
        this.initScrollAnimations();
        this.initTypewriter();
        this.initContactForm();
    }

    setupEventListeners() {
        // Smooth scrolling for navigation links
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', (e) => {
                e.preventDefault();
                const target = document.querySelector(anchor.getAttribute('href'));
                if (target) {
                    target.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }
            });
        });

        // Mobile menu toggle
        const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
        const mobileMenu = document.querySelector('.mobile-menu');
        
        if (mobileMenuBtn && mobileMenu) {
            mobileMenuBtn.addEventListener('click', () => {
                mobileMenu.classList.toggle('active');
            });
        }

        // Window resize handler
        window.addEventListener('resize', () => {
            if (this.skillsChart) this.skillsChart.resize();
            if (this.neuralNetwork) this.neuralNetwork.resize();
        });
    }

    initNeuralNetwork() {
        const canvas = document.getElementById('neural-network');
        if (!canvas) return;

        const ctx = canvas.getContext('2d');
        let nodes = [];
        let connections = [];
        let animationId;

        // Create nodes
        const createNodes = () => {
            nodes = [];
            const nodeCount = Math.floor(Math.random() * 20) + 15;
            
            for (let i = 0; i < nodeCount; i++) {
                nodes.push({
                    x: Math.random() * canvas.width,
                    y: Math.random() * canvas.height,
                    vx: (Math.random() - 0.5) * 0.5,
                    vy: (Math.random() - 0.5) * 0.5,
                    radius: Math.random() * 3 + 2,
                    opacity: Math.random() * 0.8 + 0.2
                });
            }
        };

        // Create connections between nearby nodes
        const createConnections = () => {
            connections = [];
            for (let i = 0; i < nodes.length; i++) {
                for (let j = i + 1; j < nodes.length; j++) {
                    const distance = Math.sqrt(
                        Math.pow(nodes[i].x - nodes[j].x, 2) + 
                        Math.pow(nodes[i].y - nodes[j].y, 2)
                    );
                    
                    if (distance < 150) {
                        connections.push({
                            from: i,
                            to: j,
                            opacity: 1 - (distance / 150)
                        });
                    }
                }
            }
        };

        // Animation loop
        const animate = () => {
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            
            // Update and draw nodes
            nodes.forEach(node => {
                node.x += node.vx;
                node.y += node.vy;
                
                // Bounce off edges
                if (node.x < 0 || node.x > canvas.width) node.vx *= -1;
                if (node.y < 0 || node.y > canvas.height) node.vy *= -1;
                
                // Draw node
                ctx.beginPath();
                ctx.arc(node.x, node.y, node.radius, 0, Math.PI * 2);
                ctx.fillStyle = `rgba(0, 212, 255, ${node.opacity})`;
                ctx.fill();
            });
            
            // Draw connections
            connections.forEach(conn => {
                const fromNode = nodes[conn.from];
                const toNode = nodes[conn.to];
                
                ctx.beginPath();
                ctx.moveTo(fromNode.x, fromNode.y);
                ctx.lineTo(toNode.x, toNode.y);
                ctx.strokeStyle = `rgba(0, 255, 255, ${conn.opacity * 0.3})`;
                ctx.lineWidth = 1;
                ctx.stroke();
            });
            
            animationId = requestAnimationFrame(animate);
        };

        // Initialize
        const init = () => {
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
            createNodes();
            createConnections();
            animate();
        };

        // Resize handler
        const resize = () => {
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
            createNodes();
            createConnections();
        };

        init();
        window.addEventListener('resize', resize);
        
        this.neuralNetwork = { canvas, resize };
    }

    initSkillsChart() {
        const chartContainer = document.getElementById('skills-chart');
        if (!chartContainer) return;

        // Skills data
        const skillsData = [
            { name: 'Python', value: 90 },
            { name: 'Machine Learning', value: 85 },
            { name: 'Computer Vision', value: 80 },
            { name: 'Deep Learning', value: 75 },
            { name: 'JavaScript', value: 70 },
            { name: 'React/Flask', value: 65 },
            { name: 'Data Analysis', value: 85 },
            { name: 'SQL/NoSQL', value: 60 }
        ];

        // Initialize ECharts
        const chart = echarts.init(chartContainer);
        
        const option = {
            backgroundColor: 'transparent',
            radar: {
                indicator: skillsData.map(skill => ({
                    name: skill.name,
                    max: 100
                })),
                center: ['50%', '50%'],
                radius: '70%',
                axisLine: {
                    lineStyle: {
                        color: 'rgba(0, 212, 255, 0.3)'
                    }
                },
                splitLine: {
                    lineStyle: {
                        color: 'rgba(0, 212, 255, 0.2)'
                    }
                },
                axisLabel: {
                    color: '#f8f9fa',
                    fontSize: 12
                },
                name: {
                    textStyle: {
                        color: '#00d4ff',
                        fontSize: 14
                    }
                }
            },
            series: [{
                type: 'radar',
                data: [{
                    value: skillsData.map(skill => skill.value),
                    name: 'Skills',
                    areaStyle: {
                        color: 'rgba(0, 212, 255, 0.2)'
                    },
                    lineStyle: {
                        color: '#00d4ff',
                        width: 2
                    },
                    itemStyle: {
                        color: '#00ffff'
                    }
                }],
                animationDuration: 2000,
                animationEasing: 'cubicOut'
            }]
        };

        chart.setOption(option);
        this.skillsChart = chart;

        // Animate on scroll
        this.observeElement(chartContainer, () => {
            chart.setOption(option, true);
        });
    }

    initProjectCarousel() {
        const carousel = document.querySelector('.project-carousel');
        if (!carousel) return;

        // Project data
        const projects = [
            {
                title: 'ADHD Detection System',
                description: 'Pose estimation and computer vision for ADHD diagnosis support',
                tech: ['Python', 'OpenCV', 'TensorFlow', 'MediaPipe'],
                image: 'resources/project-tech.jpg',
                link: '#'
            },
            {
                title: 'Smart Task Scheduler',
                description: 'AI-powered task prioritization and productivity optimization',
                tech: ['Python', 'Flask', 'Machine Learning', 'Bootstrap'],
                image: 'resources/project-time.jpg',
                link: '#'
            },
            {
                title: 'Driver Drowsiness Detection',
                description: 'Real-time fatigue monitoring using computer vision',
                tech: ['Python', 'OpenCV', 'CNN', 'Real-time Processing'],
                image: 'resources/project-tech.jpg',
                link: '#'
            },
            {
                title: 'Full-Stack Web Apps',
                description: 'Modern web applications with responsive design',
                tech: ['JavaScript', 'React', 'Node.js', 'MongoDB'],
                image: 'resources/project-time.jpg',
                link: '#'
            }
        ];

        // Create project cards
        const createProjectCard = (project) => {
            return `
                <div class="project-card">
                    <div class="project-image">
                        <img src="${project.image}" alt="${project.title}" loading="lazy">
                        <div class="project-overlay">
                            <a href="${project.link}" class="project-link">
                                <i class="fas fa-external-link-alt"></i>
                            </a>
                        </div>
                    </div>
                    <div class="project-content">
                        <h3 class="project-title">${project.title}</h3>
                        <p class="project-description">${project.description}</p>
                        <div class="project-tech">
                            ${project.tech.map(tech => `<span class="tech-tag">${tech}</span>`).join('')}
                        </div>
                    </div>
                </div>
            `;
        };

        carousel.innerHTML = projects.map(createProjectCard).join('');

        // Initialize Splide carousel
        const splide = new Splide(carousel, {
            type: 'loop',
            perPage: 3,
            perMove: 1,
            gap: '2rem',
            autoplay: true,
            interval: 4000,
            pauseOnHover: true,
            breakpoints: {
                1024: { perPage: 2 },
                768: { perPage: 1 }
            }
        });

        splide.mount();
        this.projectsCarousel = splide;
    }

    initScrollAnimations() {
        // Animate elements on scroll
        const animateElements = document.querySelectorAll('.animate-on-scroll');
        
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('animated');
                }
            });
        }, {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        });

        animateElements.forEach(el => observer.observe(el));
    }

    initTypewriter() {
        const typewriterElement = document.querySelector('.typewriter-text');
        if (!typewriterElement) return;

        const texts = [
            'AI & Machine Learning Enthusiast',
            'Computer Vision Specialist',
            'Full-Stack Developer',
            'Innovation Driven Engineer'
        ];

        const typed = new Typed(typewriterElement, {
            strings: texts,
            typeSpeed: 50,
            backSpeed: 30,
            backDelay: 2000,
            loop: true,
            showCursor: true,
            cursorChar: '|'
        });
    }

    initContactForm() {
        const form = document.querySelector('.contact-form');
        if (!form) return;

        form.addEventListener('submit', (e) => {
            e.preventDefault();
            
            // Get form data
            const formData = new FormData(form);
            const data = Object.fromEntries(formData);
            
            // Simulate form submission
            this.showNotification('Message sent successfully!', 'success');
            form.reset();
        });

        // Add smart suggestions
        const subjectInput = form.querySelector('input[name="subject"]');
        if (subjectInput) {
            subjectInput.addEventListener('input', (e) => {
                this.showSuggestions(e.target.value, e.target);
            });
        }
    }

    showSuggestions(input, target) {
        const suggestions = [
            'Collaboration Opportunity',
            'Project Discussion',
            'Technical Consultation',
            'Job Opportunity',
            'Research Partnership'
        ];

        const filtered = suggestions.filter(s => 
            s.toLowerCase().includes(input.toLowerCase())
        );

        // Remove existing suggestion dropdown
        const existingDropdown = target.parentNode.querySelector('.suggestions');
        if (existingDropdown) {
            existingDropdown.remove();
        }

        if (filtered.length > 0 && input.length > 0) {
            const dropdown = document.createElement('div');
            dropdown.className = 'suggestions';
            dropdown.innerHTML = filtered.map(s => 
                `<div class="suggestion-item" onclick="this.parentNode.previousElementSibling.value='${s}'; this.parentNode.remove();">${s}</div>`
            ).join('');
            
            target.parentNode.appendChild(dropdown);
        }
    }

    showNotification(message, type = 'info') {
        const notification = document.createElement('div');
        notification.className = `notification ${type}`;
        notification.textContent = message;
        
        document.body.appendChild(notification);
        
        // Animate in
        setTimeout(() => notification.classList.add('show'), 100);
        
        // Remove after 3 seconds
        setTimeout(() => {
            notification.classList.remove('show');
            setTimeout(() => notification.remove(), 300);
        }, 3000);
    }

    observeElement(element, callback) {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    callback();
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.1 });

        observer.observe(element);
    }
}

// Initialize app when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    new PortfolioApp();
});

// Add some utility functions
window.PortfolioUtils = {
    // Smooth scroll to element
    scrollTo: (selector) => {
        const element = document.querySelector(selector);
        if (element) {
            element.scrollIntoView({ behavior: 'smooth' });
        }
    },

    // Copy text to clipboard
    copyToClipboard: (text) => {
        navigator.clipboard.writeText(text).then(() => {
            window.app.showNotification('Copied to clipboard!', 'success');
        });
    },

    // Toggle dark/light mode (future enhancement)
    toggleTheme: () => {
        document.body.classList.toggle('light-theme');
        localStorage.setItem('theme', document.body.classList.contains('light-theme') ? 'light' : 'dark');
    }
};