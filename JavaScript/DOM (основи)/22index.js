// 1
const input = document.getElementById('text-input');
const button = document.getElementById('change-btn');
button.textContent = input.value;

// 2
const image = document.getElementById('main-image');
image.src = 'https://picsum.photos/id/237/200/150';

// 3
const link = document.getElementById('main-link');
link.href = 'https://github.com';

const secondImage = document.getElementById('second-image');
secondImage.alt = 'Випадкове зображення з Picsum';

// 4
const firstItem = document.querySelector('#list li');
firstItem.textContent = 'Оновлений перший елемент';