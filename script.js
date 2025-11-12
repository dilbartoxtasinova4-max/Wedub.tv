function showCategory(cat) {
  let categories = document.querySelectorAll('.category');
  categories.forEach(c => c.style.display = 'none');
  document.getElementById(cat).style.display = 'flex';
}

