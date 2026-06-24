const mainImage = document.getElementById('kratosImage');
const thumbs = document.querySelectorAll('.kratos-thumbnails img');
thumbs.forEach(thumb => {
    thumb.addEventListener('mouseenter', () => {
        mainImage.src = thumb.src;
        mainImage.alt = thumb.alt;
    });
});