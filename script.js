
const ROTATION_TIME = 14000;

let current = 0;

const app = document.getElementById('app');

function applyTheme(theme){

  app.classList.remove(
    'theme-fantasy',
    'theme-scifi',
    'theme-magic'
  );

  switch(theme){

    case 'fantasy':
      app.classList.add('theme-fantasy');
      break;

    case 'scifi':
      app.classList.add('theme-scifi');
      break;

    case 'magic':
      app.classList.add('theme-magic');
      break;
  }
}

function loadBook(index){

  const book = BOOKS[index];

  if(!book) return;

  document.getElementById('cover').src =
    `books/${book.folder}/cover.jpg`;

  document.getElementById('character').src =
    `books/${book.folder}/character.png`;

  document.getElementById('title').textContent =
    book.title || '';

  document.getElementById('author').textContent =
    book.author || '';

  document.getElementById('saga').textContent =
    book.saga || '';

  document.getElementById('synopsis').textContent =
    book.synopsis || '';

  document.getElementById('quote').textContent =
    `“${book.quote || ''}”`;

  document.getElementById('character-name').textContent =
    book.character || '';

  applyTheme(book.theme);
}

function nextBook(){

  current++;

  if(current >= BOOKS.length){
    current = 0;
  }

  loadBook(current);
}

loadBook(current);

setInterval(nextBook, ROTATION_TIME);
