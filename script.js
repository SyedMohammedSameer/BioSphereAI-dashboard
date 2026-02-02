// Organic Canvas Animation - Simulating living organisms
function initOrganicBackground() {
    const canvas = document.getElementById('organism-canvas');
    const ctx = canvas.getContext('2d');
    
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    
    // Organism particles
    const organisms = [];
    const organismCount = 100;
    
    // Connection lines (like mycelium network)
    const connections = [];
    
    class Organism {
        constructor() {
            this.x = Math.random() * canvas.width;
            this.y = Math.random() * canvas.height;
            this.size = Math.random() * 3 + 1;
            this.speedX = (Math.random() - 0.5) * 0.5;
            this.speedY = (Math.random() - 0.5) * 0.5;
            this.hue = Math.random() * 60 + 120; // Green-ish colors
            this.opacity = Math.random() * 0.5 + 0.3;
        }
        
        update() {
            this.x += this.speedX;
            this.y += this.speedY;
            
            // Wrap around screen
            if (this.x > canvas.width) this.x = 0;
            if (this.x < 0) this.x = canvas.width;
            if (this.y > canvas.height) this.y = 0;
            if (this.y < 0) this.y = canvas.height;
        }
        
        draw() {
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
            ctx.fillStyle = `hsla(${this.hue}, 70%, 50%, ${this.opacity})`;
            ctx.fill();
            
            // Glow effect
            ctx.shadowBlur = 10;
            ctx.shadowColor = `hsla(${this.hue}, 70%, 50%, 0.5)`;
        }
    }
    
    // Initialize organisms
    for (let i = 0; i < organismCount; i++) {
        organisms.push(new Organism());
    }
    
    // Animation loop
    function animate() {
        ctx.fillStyle = 'rgba(5, 10, 8, 0.1)';
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        
        // Update and draw organisms
        organisms.forEach(org => {
            org.update();
            org.draw();
        });
        
        // Draw connections between nearby organisms
        for (let i = 0; i < organisms.length; i++) {
            for (let j = i + 1; j < organisms.length; j++) {
                const dx = organisms[i].x - organisms[j].x;
                const dy = organisms[i].y - organisms[j].y;
                const distance = Math.sqrt(dx * dx + dy * dy);
                
                if (distance < 150) {
                    const opacity = (1 - distance / 150) * 0.3;
                    ctx.beginPath();
                    ctx.moveTo(organisms[i].x, organisms[i].y);
                    ctx.lineTo(organisms[j].x, organisms[j].y);
                    ctx.strokeStyle = `rgba(61, 220, 132, ${opacity})`;
                    ctx.lineWidth = 1;
                    ctx.stroke();
                }
            }
        }
        
        requestAnimationFrame(animate);
    }
    
    animate();
    
    // Handle resize
    window.addEventListener('resize', () => {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    });
}

// Initialize when page loads
window.addEventListener('load', initOrganicBackground);

// Smooth scroll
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

// Active nav link on scroll
window.addEventListener('scroll', () => {
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-link');
    
    let current = '';
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (scrollY >= sectionTop - 200) {
            current = section.getAttribute('id');
        }
    });
    
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${current}`) {
            link.classList.add('active');
        }
    });
});

// Intersection Observer for animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe all cards
document.addEventListener('DOMContentLoaded', () => {
    const animatedElements = document.querySelectorAll('.bio-card, .stat-card, .biome-card, .feature-card, .tech-category');
    animatedElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.8s ease-out, transform 0.8s ease-out';
        observer.observe(el);
    });
});

// Biome card hover effects
document.addEventListener('DOMContentLoaded', () => {
    const biomeCards = document.querySelectorAll('.biome-card');
    
    biomeCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-10px) scale(1.02)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
    });
});

// Tech item hover sound effect (visual)
document.addEventListener('DOMContentLoaded', () => {
    const techItems = document.querySelectorAll('.tech-item');
    
    techItems.forEach(item => {
        item.addEventListener('mouseenter', function() {
            this.style.boxShadow = '0 0 20px rgba(61, 220, 132, 0.3)';
        });
        
        item.addEventListener('mouseleave', function() {
            this.style.boxShadow = 'none';
        });
    });
});

// Feature card number animation
const featureObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const number = entry.target.querySelector('.feature-number');
            if (number && !number.dataset.animated) {
                number.style.transition = 'all 1s ease-out';
                number.style.color = 'rgba(61, 220, 132, 0.3)';
                number.style.transform = 'scale(1.1)';
                number.dataset.animated = 'true';
            }
        }
    });
}, { threshold: 0.5 });

document.addEventListener('DOMContentLoaded', () => {
    const featureCards = document.querySelectorAll('.feature-card');
    featureCards.forEach(card => featureObserver.observe(card));
});

// Parallax effect for hero content
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const heroContent = document.querySelector('.hero-content');
    
    if (heroContent && scrolled < window.innerHeight) {
        const speed = 0.2;
        heroContent.style.transform = `translateY(${scrolled * speed}px)`;
        heroContent.style.opacity = 1 - (scrolled / window.innerHeight) * 0.6;
    }
});

// Organic pulse effect on hover
document.addEventListener('DOMContentLoaded', () => {
    const cards = document.querySelectorAll('.bio-card');
    
    cards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.borderColor = 'rgba(61, 220, 132, 0.4)';
            this.style.boxShadow = '0 8px 32px rgba(0, 0, 0, 0.3), 0 0 30px rgba(61, 220, 132, 0.2)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.borderColor = 'rgba(61, 220, 132, 0.2)';
            this.style.boxShadow = '0 8px 32px rgba(0, 0, 0, 0.3), inset 0 1px 0 rgba(61, 220, 132, 0.1)';
        });
    });
});

// Stats counter animation
function animateValue(element, start, end, duration) {
    const range = end - start;
    const increment = range / (duration / 16);
    let current = start;
    
    const timer = setInterval(() => {
        current += increment;
        if ((increment > 0 && current >= end) || (increment < 0 && current <= end)) {
            current = end;
            clearInterval(timer);
        }
        
        const text = element.textContent.trim();
        if (text.includes('K')) {
            element.textContent = Math.round(current) + 'K+';
        } else if (text === 'Real-time') {
            // Don't animate this one
            clearInterval(timer);
        } else {
            element.textContent = Math.round(current);
        }
    }, 16);
}

const statsObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const statNumber = entry.target.querySelector('.stat-number');
            if (statNumber && !statNumber.dataset.animated) {
                const text = statNumber.textContent.trim();
                
                if (text === '4') {
                    animateValue(statNumber, 0, 4, 1500);
                } else if (text === '115K+') {
                    animateValue(statNumber, 0, 115, 2000);
                } else if (text === '3D') {
                    // Don't animate
                }
                
                statNumber.dataset.animated = 'true';
            }
        }
    });
}, { threshold: 0.5 });

document.addEventListener('DOMContentLoaded', () => {
    const statCards = document.querySelectorAll('.stat-card');
    statCards.forEach(card => statsObserver.observe(card));
});

// Custom cursor effect (organic growth)
const cursor = document.createElement('div');
cursor.className = 'organic-cursor';
document.body.appendChild(cursor);

const cursorTrail = [];
const trailLength = 10;

for (let i = 0; i < trailLength; i++) {
    const trail = document.createElement('div');
    trail.className = 'cursor-trail';
    document.body.appendChild(trail);
    cursorTrail.push(trail);
}

let mouseX = 0;
let mouseY = 0;

document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    
    cursor.style.left = e.clientX + 'px';
    cursor.style.top = e.clientY + 'px';
});

// Animate trail
function animateTrail() {
    let x = mouseX;
    let y = mouseY;
    
    cursorTrail.forEach((trail, index) => {
        const nextTrail = cursorTrail[index + 1] || cursorTrail[0];
        
        x += (parseInt(nextTrail.style.left) - x) * 0.3;
        y += (parseInt(nextTrail.style.top) - y) * 0.3;
        
        trail.style.left = x + 'px';
        trail.style.top = y + 'px';
        trail.style.opacity = 1 - (index / trailLength);
        trail.style.transform = `scale(${1 - (index / trailLength) * 0.5})`;
    });
    
    requestAnimationFrame(animateTrail);
}

animateTrail();

// Add cursor styles
const style = document.createElement('style');
style.textContent = `
    .organic-cursor {
        width: 12px;
        height: 12px;
        background: radial-gradient(circle, rgba(61, 220, 132, 0.8) 0%, rgba(61, 220, 132, 0.4) 50%, transparent 100%);
        border-radius: 50%;
        position: fixed;
        pointer-events: none;
        z-index: 9999;
        transform: translate(-50%, -50%);
        mix-blend-mode: screen;
    }
    
    .cursor-trail {
        width: 8px;
        height: 8px;
        background: radial-gradient(circle, rgba(44, 130, 201, 0.6) 0%, transparent 100%);
        border-radius: 50%;
        position: fixed;
        pointer-events: none;
        z-index: 9998;
        transform: translate(-50%, -50%);
        mix-blend-mode: screen;
    }
    
    a:hover ~ .organic-cursor,
    button:hover ~ .organic-cursor {
        transform: translate(-50%, -50%) scale(1.5);
        background: radial-gradient(circle, rgba(61, 220, 132, 1) 0%, rgba(61, 220, 132, 0.6) 50%, transparent 100%);
    }
`;
document.head.appendChild(style);

// Console easter egg
console.log('%c🌍 BioSphere 2 Explorer ', 'background: linear-gradient(90deg, #3ddc84, #2c82c9); color: #000; font-size: 20px; font-weight: bold; padding: 10px;');
console.log('%cLiving Data Intelligence for Earth Science 🌿', 'color: #3ddc84; font-size: 14px;');
console.log('%c4 AI Agents | RAG-Powered | Real-time 3D', 'color: #2c82c9; font-size: 12px;');
console.log('%cMade by Mohammed Sameer', 'color: #a5d6a7; font-size: 12px;');
