// script.js
function searchSchemes() {
    const input = document.getElementById('search').value.toLowerCase();
    const schemes = document.querySelectorAll('.scheme');
    schemes.forEach(scheme => {
        const text = scheme.textContent.toLowerCase();
        scheme.style.display = text.includes(input) ? 'block' : 'none';
    });
}

// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        document.querySelector(this.getAttribute('href')).scrollIntoView({
            behavior: 'smooth'
        });
    });
});