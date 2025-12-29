const filterButtons = document.querySelectorAll('.filter-nav button');
const articles = document.querySelectorAll('.work-item');

filterButtons.forEach(button => {
  button.addEventListener('click', () => {
    const category = button.getAttribute('data-filter');

    articles.forEach(article => {
      if (category === 'all' || article.getAttribute('data-category') === category) {
        article.style.display = 'block';
      } else {
        article.style.display = 'none';
      }
    });
  });
});