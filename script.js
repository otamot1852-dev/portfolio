// Mobile Navigation Toggle
const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('navMenu');
const navLinks = document.querySelectorAll('.nav-link');

hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
});

// Close menu when clicking on a link
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
    });
});

// Smooth scroll for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Contact Form Submission
const contactForm = document.getElementById('contactForm');

contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const formData = {
        name: document.getElementById('name').value,
        email: document.getElementById('email').value,
        message: document.getElementById('message').value
    };
    
    // Here you would typically send the data to a server
    console.log('Form submitted:', formData);
    
    // Show success message
    alert('메시지가 성공적으로 전송되었습니다!');
    
    // Reset form
    contactForm.reset();
});

// Scroll animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe project slides
document.querySelectorAll('.project-slide').forEach(slide => {
    slide.style.opacity = '0';
    slide.style.transform = 'translateX(50px)';
    slide.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(slide);
});

// Create and position project icons randomly
const projectsIconContainer = document.getElementById('projectsIconContainer');
const projectIcons = [
    { name: 'App Design', color: 'project-icon-1', shape: 'shape-circle' },
    { name: 'Logo', color: 'project-icon-2', shape: 'shape-triangle' },
    { name: 'Poster', color: 'project-icon-3', shape: 'shape-square' },
    { name: 'Package', color: 'project-icon-4', shape: 'shape-diamond' },
    { name: 'Branding', color: 'project-icon-5', shape: 'shape-hexagon' },
    { name: 'Illustration', color: 'project-icon-6', shape: 'shape-pentagon' },
    { name: 'Typography', color: 'project-icon-1', shape: 'shape-star' },
    { name: 'Editorial', color: 'project-icon-2', shape: 'shape-circle' },
    { name: 'Motion', color: 'project-icon-3', shape: 'shape-triangle' },
    { name: '3D', color: 'project-icon-4', shape: 'shape-square' },
    { name: 'Photography', color: 'project-icon-5', shape: 'shape-diamond' },
    { name: 'Print', color: 'project-icon-6', shape: 'shape-hexagon' }
];

// 호버 타이머를 저장할 객체
const hoverTimers = new Map();

function createProjectIcons() {
    const containerWidth = projectsIconContainer.offsetWidth;
    const containerHeight = projectsIconContainer.offsetHeight;
    const iconSize = 120;
    
    projectIcons.forEach((project, index) => {
        const icon = document.createElement('div');
        icon.className = `project-icon ${project.color} ${project.shape}`;
        
        // 텍스트를 별도 요소로 생성
        const textElement = document.createElement('div');
        textElement.className = 'project-icon-text';
        textElement.textContent = project.name;
        icon.appendChild(textElement);
        
        // Random position with collision detection
        let attempts = 0;
        let x, y;
        do {
            x = Math.random() * (containerWidth - iconSize);
            y = Math.random() * (containerHeight - iconSize);
            attempts++;
        } while (attempts < 50 && isOverlapping(x, y, iconSize));
        
        icon.style.left = `${x}px`;
        icon.style.top = `${y}px`;
        icon.style.animationDelay = `${index * 0.5}s`;
        
        // 호버 이벤트 - 1초 후 텍스트 표시
        let hoverTimer;
        icon.addEventListener('mouseenter', () => {
            hoverTimer = setTimeout(() => {
                textElement.classList.add('show');
            }, 1000);
            hoverTimers.set(icon, hoverTimer);
        });
        
        icon.addEventListener('mouseleave', () => {
            if (hoverTimer) {
                clearTimeout(hoverTimer);
                hoverTimers.delete(icon);
            }
            textElement.classList.remove('show');
        });
        
        // Add click interaction
        icon.addEventListener('click', () => {
            alert(`${project.name} 프로젝트를 확인하세요!`);
        });
        
        projectsIconContainer.appendChild(icon);
    });
}

function isOverlapping(x, y, size) {
    const existingIcons = document.querySelectorAll('.project-icon');
    const padding = 20;
    
    for (let icon of existingIcons) {
        const iconX = parseFloat(icon.style.left);
        const iconY = parseFloat(icon.style.top);
        
        if (Math.abs(x - iconX) < size + padding && Math.abs(y - iconY) < size + padding) {
            return true;
        }
    }
    return false;
}

// Initialize project icons when page loads
window.addEventListener('load', () => {
    createProjectIcons();
});

// Reposition icons on window resize
let resizeTimer;
window.addEventListener('resize', () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => {
        // 모든 타이머 정리
        hoverTimers.forEach((timer) => clearTimeout(timer));
        hoverTimers.clear();
        
        const icons = document.querySelectorAll('.project-icon');
        icons.forEach(icon => icon.remove());
        createProjectIcons();
    }, 250);
});

// Parallax effect for hero shapes
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const shapes = document.querySelectorAll('.shape');
    
    shapes.forEach((shape, index) => {
        const speed = 0.5 + (index * 0.1);
        shape.style.transform = `translateY(${scrolled * speed}px) rotate(${scrolled * 0.1}deg)`;
    });
});

// Active navigation link on scroll
const sections = document.querySelectorAll('section[id]');

window.addEventListener('scroll', () => {
    const scrollY = window.pageYOffset;
    
    sections.forEach(section => {
        const sectionHeight = section.offsetHeight;
        const sectionTop = section.offsetTop - 100;
        const sectionId = section.getAttribute('id');
        
        if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
            document.querySelectorAll('.nav-link').forEach(link => {
                link.classList.remove('active');
                if (link.getAttribute('href') === `#${sectionId}`) {
                    link.classList.add('active');
                }
            });
        }
    });
});

