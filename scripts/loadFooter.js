// Select the placeholder for the footer
const footerPlaceholder = document.getElementById('footer');

// Fetch and insert the footer.html content.
// "no-cache" makes the browser check for a newer footer.html every time
// (a cheap 304 when unchanged), so a cached old footer can't be mixed
// with newer stylesheets after a deploy.
fetch('/footer.html', { cache: 'no-cache' })
    .then(response => {
        if (!response.ok) {
            throw new Error('Failed to load footer');
        }
        return response.text();
    })
    .then(data => {
        footerPlaceholder.innerHTML = data;
    })
    .catch(error => {
        console.error('Error loading footer:', error);
    });
