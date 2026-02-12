const pageUrls = {
    about: '?about',
    contact: '?contact',
    gallery: '?gallery'
};

function RenderAboutPage() {
    document.querySelector('main').innerHTML = `
        <h1 class="title">About Me</h1>
        <p>Lorem Ipsum is simply dummy text of the printing and typesetting industry.</p>
    `;
}

function RenderContactPage() {
    document.querySelector('main').innerHTML = `
        <h1 class="title">Contact</h1>
        <form id="contact-form">
            <input type="text" placeholder="Imię" required><br><br>
            <input type="email" placeholder="Email" required><br><br>
            <textarea placeholder="Wiadomość"></textarea><br><br>
            <button type="submit">Send</button>
        </form>
    `;

    document.getElementById('contact-form').addEventListener('submit', (e) => {
        e.preventDefault();
        alert('Form submitted!');
    });
}

function RenderGalleryPage() {
    document.querySelector('main').innerHTML = `
        <h1 class="title">Gallery</h1>
        <div class="gallery-grid">
            ${Array.from({ length: 9 }).map((_, i) => `
                <img src="https://picsum.photos/300?random=${i}" loading="lazy">
            `).join('')}
        </div>
    `;
}

document.querySelector('#about-link').addEventListener('click', () => {
    history.pushState({ page: 'about' }, "About", pageUrls.about);
    RenderAboutPage();
});

document.querySelector('#contact-link').addEventListener('click', () => {
    history.pushState({ page: 'contact' }, "Contact", pageUrls.contact);
    RenderContactPage();
});

document.querySelector('#gallery-link').addEventListener('click', () => {
    history.pushState({ page: 'gallery' }, "Gallery", pageUrls.gallery);
    RenderGalleryPage();
});

document.getElementById('theme-toggle').addEventListener('click', () => {
    document.body.classList.toggle('dark-mode');
});

function popStateHandler() {
    const loc = window.location.search;
    if (loc === pageUrls.contact) RenderContactPage();
    else if (loc === pageUrls.about) RenderAboutPage();
    else if (loc === pageUrls.gallery) RenderGalleryPage();
}

window.onpopstate = popStateHandler;
popStateHandler();