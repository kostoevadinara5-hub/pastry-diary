const form = document.getElementById('review-form');
const reviewsList = document.getElementById('reviews-list');

form.addEventListener('submit', function (e) {
    e.preventDefault();

    const name = document.getElementById('name').value.trim();
    const rating = document.getElementById('rating').value;
    const text = document.getElementById('text').value.trim();

    if (!name || !text) return;

    const stars = '★'.repeat(Number(rating)) + '☆'.repeat(5 - Number(rating));

    const review = document.createElement('article');
    review.className = 'review';

    const date = new Date().toLocaleDateString('ru-RU', {
        day: 'numeric',
        month: 'long'
    });

    review.innerHTML = `
        <div class="review-header">
            <span class="review-name">${name}</span>
            <span class="review-date">${date}</span>
        </div>
        <p class="review-text">${text}</p>
        <div class="review-stars">${stars}</div>
    `;

    reviewsList.prepend(review);
    form.reset();
});