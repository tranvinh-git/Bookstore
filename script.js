const booksContainer = document.getElementById('booksContainer');
const searchInput = document.getElementById('searchInput');
const genreFilter = document.getElementById('genreFilter');
const sortSelect = document.getElementById('sortSelect');
const totalBooksSpan = document.getElementById('totalBooks');
const bookModal = document.getElementById('bookModal');
const closeBtn = document.querySelector('.close');

let currentBookIndex = null;

function displayBooks(booksToDisplay) {
    booksContainer.innerHTML = '';
    totalBooksSpan.textContent = booksToDisplay.length;
    
    booksToDisplay.forEach((book, displayIndex) => {
        const actualIndex = books.findIndex(b => b.name === book.name);
        const bookCard = document.createElement('div');
        bookCard.className = 'book-card';
        
        const likeIcon = book.liked ? '❤️' : '🤍';
        
        bookCard.innerHTML = `
            <div class="book-cover">
                <div class="cover-placeholder">📖</div>
            </div>
            <div class="book-info">
                <h3 class="book-title">${book.name}</h3>
                <p class="book-author">von ${book.author}</p>
                <p class="book-genre">${book.genre}</p>
                <p class="book-price">${book.price.toFixed(2)}€</p>
                <div class="book-actions">
                    <button class="btn-details" onclick="showBookModal(${actualIndex})">Details</button>
                    <button class="btn-like" onclick="toggleLike(${actualIndex})" title="Like dieses Buch">${likeIcon} ${book.likes}</button>
                </div>
            </div>
        `;
        
        booksContainer.appendChild(bookCard);
    });
}

function filterAndSortBooks() {
    let filteredBooks = books.filter(book => {
        const matchesSearch = book.name.toLowerCase().includes(searchInput.value.toLowerCase()) ||
                             book.author.toLowerCase().includes(searchInput.value.toLowerCase());
        const matchesGenre = !genreFilter.value || book.genre === genreFilter.value;
        return matchesSearch && matchesGenre;
    });
    
    const sortValue = sortSelect.value;
    if (sortValue === 'price-asc') {
        filteredBooks.sort((a, b) => a.price - b.price);
    } else if (sortValue === 'price-desc') {
        filteredBooks.sort((a, b) => b.price - a.price);
    } else if (sortValue === 'likes') {
        filteredBooks.sort((a, b) => b.likes - a.likes);
    } else if (sortValue === 'year') {
        filteredBooks.sort((a, b) => b.publishedYear - a.publishedYear);
    } else {
        filteredBooks.sort((a, b) => a.name.localeCompare(b.name));
    }
    
    displayBooks(filteredBooks);
}

function showBookModal(index) {
    currentBookIndex = index;
    const book = books[index];
    
    document.getElementById('modalTitle').textContent = book.name;
    document.getElementById('modalAuthor').textContent = book.author;
    document.getElementById('modalGenre').textContent = book.genre;
    document.getElementById('modalYear').textContent = book.publishedYear;
    document.getElementById('modalPrice').textContent = book.price.toFixed(2);
    document.getElementById('modalLikes').textContent = book.likes;
    
    const likeBtn = document.getElementById('likeBtn');
    const likeIcon = book.liked ? '❤️' : '🤍';
    likeBtn.textContent = `${likeIcon} Like`;
    likeBtn.classList.toggle('liked', book.liked);
    
    displayComments(index);
    
    document.getElementById('commentName').value = '';
    document.getElementById('commentText').value = '';
    
    bookModal.style.display = 'block';
}

function displayComments(index) {
    const book = books[index];
    const commentsContainer = document.getElementById('commentsContainer');
    commentsContainer.innerHTML = '';
    
    if (book.comments.length > 0) {
        book.comments.forEach(comment => {
            const commentDiv = document.createElement('div');
            commentDiv.className = 'comment';
            commentDiv.innerHTML = `
                <p><strong>${comment.name}</strong></p>
                <p>${comment.comment}</p>
            `;
            commentsContainer.appendChild(commentDiv);
        });
    } else {
        commentsContainer.innerHTML = '<p class="no-comments">Noch keine Bewertungen vorhanden.</p>';
    }
}

function toggleLike(index) {
    books[index].liked = !books[index].liked;
    if (books[index].liked) {
        books[index].likes++;
    } else {
        books[index].likes--;
    }
    
    if (currentBookIndex === index) {
        document.getElementById('modalLikes').textContent = books[index].likes;
        const likeBtn = document.getElementById('likeBtn');
        const likeIcon = books[index].liked ? '❤️' : '🤍';
        likeBtn.textContent = `${likeIcon} Like`;
        likeBtn.classList.toggle('liked', books[index].liked);
    }
    
    filterAndSortBooks();
}

function addComment() {
    const name = document.getElementById('commentName').value.trim();
    const text = document.getElementById('commentText').value.trim();
    
    if (!name || !text) {
        alert('Bitte füllen Sie alle Felder aus!');
        return;
    }
    
    if (currentBookIndex !== null) {
        const newComment = {
            name: name,
            comment: text
        };
        
        books[currentBookIndex].comments.push(newComment);
        
        displayComments(currentBookIndex);
        
        document.getElementById('commentName').value = '';
        document.getElementById('commentText').value = '';
        
        const submitBtn = document.getElementById('submitComment');
        const originalText = submitBtn.textContent;
        submitBtn.textContent = '✓ Kommentar hinzugefügt!';
        setTimeout(() => {
            submitBtn.textContent = originalText;
        }, 2000);
    }
}

searchInput.addEventListener('input', filterAndSortBooks);
genreFilter.addEventListener('change', filterAndSortBooks);
sortSelect.addEventListener('change', filterAndSortBooks);

closeBtn.addEventListener('click', () => {
    bookModal.style.display = 'none';
});

window.addEventListener('click', (event) => {
    if (event.target === bookModal) {
        bookModal.style.display = 'none';
    }
});

document.getElementById('likeBtn').addEventListener('click', () => {
    if (currentBookIndex !== null) {
        toggleLike(currentBookIndex);
    }
});

document.getElementById('submitComment').addEventListener('click', addComment);

document.getElementById('commentText').addEventListener('keypress', (e) => {
    if (e.key === 'Enter' && e.ctrlKey) {
        addComment();
    }
});

filterAndSortBooks();