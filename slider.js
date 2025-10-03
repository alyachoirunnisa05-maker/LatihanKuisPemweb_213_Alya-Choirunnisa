function navigateLeft() {
    let doc = document.getElementsByClassName("scroll")[0];
    window.scrollBy({
        left: -300,
        behavior: 'smooth',
    })
}

function navigateRight() {
    let doc = document.getElementsByClassName("scroll")[0];
    doc.scrollBy({
        right: 1000,
        behavior: 'smooth',
    });
    window.scrollBy({
        left: 300,
        behavior: 'smooth',
    })
}


