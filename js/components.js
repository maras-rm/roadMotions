async function loadComponent(id, file) {
    console.log('Loading', file);

    const element = document.getElementById(id);

    if (!element) {
        console.log('${id} does not exist on this page');
        return; // Placeholder doesn't exist on this page
    }

    const response = await fetch(file);
    console.log('Status: ', response.status);

    const html = await response.text();
    console.log("Loaded:", file);

    document.getElementById(id).innerHTML = html;
}

loadComponent("nav-placeholder", "components/nav.html");
loadComponent("footer-placeholder", "components/footer.html");