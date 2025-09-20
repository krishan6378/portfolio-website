
const navToggle = document.getElementById('navToggle');
const navLinks = document.getElementById('navLinks');
navToggle.addEventListener('click', () => {
    navLinks.classList.toggle('active');
});
function updateDateTime() {
    const dt = new Date();
    const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric', hour: '2-digit', minute: '2-digit', second: '2-digit' };
    document.getElementById('dateTime').textContent = dt.toLocaleDateString('en-US', options);
}
setInterval(updateDateTime, 1000);
updateDateTime();
const tabBtns = document.querySelectorAll('.tab-btn');
const tabContents = document.querySelectorAll('.tab-content');
tabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        tabBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        const tab = btn.dataset.tab;
        tabContents.forEach(c => {
            c.id === tab ? c.classList.add('active') : c.classList.remove('active');
        });
    });
});
const faqItems = document.querySelectorAll('.faq-item');
faqItems.forEach(item => {
    const question = item.querySelector('.faq-question');
    question.addEventListener('click', () => {
        faqItems.forEach(i => { if (i !== item) i.classList.remove('active'); });
        item.classList.toggle('active');
    });
});
document.querySelectorAll('.hero-buttons a').forEach(btn => {
    btn.addEventListener('click', e => {
        e.preventDefault();
        const target = document.querySelector(btn.getAttribute('href'));
        target.scrollIntoView({ behavior: 'smooth' });
    });
});
const form = document.getElementById('contactForm');
const responseDiv = document.getElementById('formResponse');
const scriptURL = 'https://script.google.com/macros/s/AKfycbyEHpQOUe63Dc09m9gvAUeQCphNwMQRmFFGnT6fadvN-KnWolmYTE_ZuJ1kKrf5RSux/exec';

form.addEventListener('submit', e => {
    e.preventDefault(); 
    const formData = new FormData(form);

    fetch(scriptURL, {
        method: 'POST',
        body: formData
    })
    .then(response => response.json())
    .then(data => {
        if (data.result === 'success') {
            responseDiv.textContent = `Form submitted successfully! Row: ${data.row}`;
            form.reset();
        } else {
            responseDiv.textContent = `Error: ${data.error}`;
        }
    })
    .catch(error => {
        responseDiv.textContent = `Error: ${error}`;
    });
});
