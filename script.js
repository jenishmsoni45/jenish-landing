document.addEventListener('mousemove', (e) => {
    const shapes = document.querySelectorAll('.shape');
    const x = (e.clientX / window.innerWidth - 0.5) * 20;
    const y = (e.clientY / window.innerHeight - 0.5) * 20;
    
    shapes.forEach((shape, index) => {
        const speed = (index + 1) * 0.5;
        shape.style.transform = `translate(${x * speed}px, ${y * speed}px)`;
    });
});

const content = document.querySelector('.content');
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        }
    });
}, { threshold: 0.1 });

if (content) {
    observer.observe(content);
}

console.log('%c👋 Hey there!', 'font-size: 24px; font-weight: bold;');
console.log('%cMy portfolio is coming soon. Stay tuned!', 'font-size: 14px; color: #6c5ce7;');
console.log('%c- Jenish Soni', 'font-size: 12px; color: #636e72;');
