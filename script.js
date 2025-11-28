document.addEventListener('DOMContentLoaded', () => {
    // Hamburger menu toggle
    const hamburger = document.querySelector('.hamburger');
    const navLinks = document.querySelector('.nav-links');
    const navFooter = document.querySelector('.nav-footer');
    const body = document.body;

    if (hamburger) {
        hamburger.addEventListener('click', () => {
            hamburger.classList.toggle('active');
            navLinks.classList.toggle('active');
            if (navFooter) {
                navFooter.classList.toggle('active');
            }
            body.style.overflow = hamburger.classList.contains('active') ? 'hidden' : '';
        });

        // Close menu when clicking on a nav link
        document.querySelectorAll('.nav-link').forEach(link => {
            link.addEventListener('click', () => {
                hamburger.classList.remove('active');
                navLinks.classList.remove('active');
                if (navFooter) {
                    navFooter.classList.remove('active');
                }
                body.style.overflow = '';
            });
        });
    }

    // Smooth scrolling for navigation links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;

            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                targetElement.scrollIntoView({
                    behavior: 'smooth'
                });

                // Update active state
                document.querySelectorAll('.nav-link').forEach(link => link.classList.remove('active'));
                this.classList.add('active');
            }
        });
    });

    // Intersection Observer for active link highlighting
    const sections = document.querySelectorAll('section');
    const navLinksObserver = document.querySelectorAll('.nav-link');

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const id = entry.target.getAttribute('id');
                navLinksObserver.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${id}`) {
                        link.classList.add('active');
                    }
                });
            }
        });
    }, { threshold: 0.5 });

    sections.forEach(section => observer.observe(section));

    // Case Study Modal Functionality
    const modal = document.getElementById('caseStudyModal');
    const modalTitle = document.getElementById('modalTitle');
    const modalContent = document.getElementById('modalContent');
    const modalClose = document.querySelector('.modal-close');
    const caseStudyLinks = document.querySelectorAll('.case-study-link');

    // Case study data
    const caseStudies = {
        elearning: {
            title: 'E-Learning Platform - Case Study',
            content: `
                <h3>Project Overview</h3>
                <p>A comprehensive Learning Management System (LMS) designed to revolutionize online education by providing an intuitive platform for instructors and students.</p>
                
                <h3>Challenge</h3>
                <p>Traditional LMS platforms were complex and difficult to navigate. We needed to create a solution that was both powerful and user-friendly, supporting real-time interactions and progress tracking.</p>
                
                <h3>Solution</h3>
                <p>Built a full-stack MERN application with the following features:</p>
                <ul>
                    <li>Real-time quiz system with instant feedback</li>
                    <li>Course creation tools with rich media support</li>
                    <li>Student progress tracking and analytics dashboard</li>
                    <li>Automated certification generation</li>
                    <li>Responsive design for mobile learning</li>
                </ul>
                
                <h3>Results</h3>
                <p>The platform successfully onboarded 500+ students in the first month, with a 95% satisfaction rate. Course completion rates increased by 40% compared to previous solutions.</p>
                
                <h3>Technologies Used</h3>
                <p>React.js, Node.js, Express.js, MongoDB, Socket.io, JWT Authentication, AWS S3</p>
            `
        },
        taskmanager: {
            title: 'Task Management App - Case Study',
            content: `
                <h3>Project Overview</h3>
                <p>A modern productivity tool designed for agile teams, featuring drag-and-drop boards and real-time collaboration capabilities.</p>
                
                <h3>Challenge</h3>
                <p>Teams needed a flexible task management solution that could adapt to different workflows while maintaining simplicity and speed.</p>
                
                <h3>Solution</h3>
                <p>Developed a Next.js application with TypeScript for type safety and Tailwind CSS for rapid UI development:</p>
                <ul>
                    <li>Drag-and-drop kanban boards with smooth animations</li>
                    <li>Real-time updates using WebSockets</li>
                    <li>Automated workflow triggers and notifications</li>
                    <li>Team collaboration features with comments and mentions</li>
                    <li>Advanced filtering and search capabilities</li>
                </ul>
                
                <h3>Results</h3>
                <p>Improved team productivity by 35% and reduced project planning time by 50%. Currently used by 20+ teams across different industries.</p>
                
                <h3>Technologies Used</h3>
                <p>Next.js, TypeScript, Tailwind CSS, Prisma, PostgreSQL, WebSockets, NextAuth</p>
            `
        },
        aicontent: {
            title: 'AI Content Generator - Case Study',
            content: `
                <h3>Project Overview</h3>
                <p>An AI-powered content generation tool that helps creators produce high-quality blog posts and social media content instantly.</p>
                
                <h3>Challenge</h3>
                <p>Content creators spent hours crafting posts. We needed to leverage AI to speed up the process while maintaining quality and brand voice.</p>
                
                <h3>Solution</h3>
                <p>Built a Python-based API with FastAPI and integrated GPT-4:</p>
                <ul>
                    <li>Custom prompt engineering for different content types</li>
                    <li>Brand voice customization and tone adjustment</li>
                    <li>Multi-platform content optimization (Twitter, LinkedIn, Blog)</li>
                    <li>Content scheduling and analytics</li>
                    <li>SEO optimization suggestions</li>
                </ul>
                
                <h3>Results</h3>
                <p>Reduced content creation time by 70%. Users generated over 10,000 pieces of content in the first quarter with a 90% satisfaction rate.</p>
                
                <h3>Technologies Used</h3>
                <p>Python, FastAPI, OpenAI GPT-4 API, Redis, PostgreSQL, React, Docker</p>
            `
        }
    };

    // Open modal when case study link is clicked
    caseStudyLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const projectId = link.getAttribute('data-project');
            const study = caseStudies[projectId];

            if (study) {
                modalTitle.textContent = study.title;
                modalContent.innerHTML = study.content;
                modal.classList.add('active');
                document.body.style.overflow = 'hidden';
            }
        });
    });

    // Close modal when X is clicked
    modalClose.addEventListener('click', () => {
        modal.classList.remove('active');
        document.body.style.overflow = '';
    });

    // Close modal when clicking outside
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            modal.classList.remove('active');
            document.body.style.overflow = '';
        }
    });

    // Close modal with Escape key
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && modal.classList.contains('active')) {
            modal.classList.remove('active');
            document.body.style.overflow = '';
        }
    });
});
