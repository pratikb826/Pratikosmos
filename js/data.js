
const BOOKS = [
  {
    id: "p1",
    title: "Pride and Prejudice",
    author: "Jane Austen",
    genre: "Fiction",
    rating: 4.8,
    stars: 5,
    coverImg: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=600&q=80",
    readUrl: "https://www.gutenberg.org/files/1342/1342-h/1342-h.htm",
    description: "Jane Austen's witty romantic comedy of manners follows the sharp, spirited Elizabeth Bennet as she clashes with the proud, wealthy Mr. Darcy, exploring pride, first impressions, and personal growth in Georgian England."
  },
  {
    id: "p2",
    title: "Frankenstein",
    author: "Mary Shelley",
    genre: "Sci-Fi",
    rating: 4.6,
    stars: 5,
    coverImg: "https://images.unsplash.com/photo-1607604276583-eef5d076aa5f?auto=format&fit=crop&w=600&q=80",
    readUrl: "https://www.gutenberg.org/files/84/84-h/84-h.htm",
    description: "Often called the first true science fiction novel. Victor Frankenstein's obsessive experiment to conquer death results in a tragic creation that is feared and rejected by the world around it."
  },
  {
    id: "p3",
    title: "Sherlock Holmes: A Study in Scarlet",
    author: "Arthur Conan Doyle",
    genre: "Mystery",
    rating: 4.7,
    stars: 5,
    coverImg: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=600&q=80",
    readUrl: "https://www.gutenberg.org/files/1661/1661-h/1661-h.htm",
    description: "The story that introduced the world's most famous detective. Alongside Dr. Watson, Sherlock Holmes uses sharp observation and deduction to untangle a baffling murder in Victorian London."
  },
  {
    id: "p4",
    title: "Alice's Adventures in Wonderland",
    author: "Lewis Carroll",
    genre: "Fantasy",
    rating: 4.5,
    stars: 4,
    coverImg: "https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?auto=format&fit=crop&w=600&q=80",
    readUrl: "https://www.gutenberg.org/files/11/11-h/11-h.htm",
    description: "A whimsical journey down the rabbit hole into a nonsensical world of talking animals, a mad tea party, and a fearsome Queen of Hearts — a cornerstone of fantasy literature."
  },
  {
    id: "p5",
    title: "The Odyssey",
    author: "Homer",
    genre: "Drama",
    rating: 4.4,
    stars: 4,
    coverImg: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=600&q=80",
    readUrl: "https://www.gutenberg.org/cache/epub/1727/pg1727-images.html",
    description: "The legendary Greek epic following Odysseus on his perilous decade-long voyage home from the Trojan War, facing monsters, gods, and temptation at every turn."
  },
  {
    id: "p6",
    title: "Reflections on Life",
    author: "Aristotle",
    genre: "Biography",
    rating: 4.3,
    stars: 4,
    coverImg: "https://images.unsplash.com/photo-1541701494587-cb58502866ab?auto=format&fit=crop&w=600&q=80",
    readUrl: "https://www.gutenberg.org/cache/epub/6758/pg6758-images.html",
    description: "A collection of Aristotle's foundational writing on nature, the mind, and human development — some of the earliest recorded analytical thought in Western history."
  },
  {
    id: "p7",
    title: "Dracula",
    author: "Bram Stoker",
    genre: "Mystery",
    rating: 4.6,
    stars: 5,
    coverImg: "https://images.unsplash.com/photo-1509281373149-e957c6296406?auto=format&fit=crop&w=600&q=80",
    readUrl: "https://www.gutenberg.org/files/345/345-h/345-h.htm",
    description: "Told through letters and diary entries, this gothic classic follows the hunt for Count Dracula as he spreads his curse from Transylvania to England."
  },
  {
    id: "p8",
    title: "The Time Machine",
    author: "H. G. Wells",
    genre: "Sci-Fi",
    rating: 4.5,
    stars: 4,
    coverImg: "https://images.unsplash.com/photo-1462331940025-496dfbfc7564?auto=format&fit=crop&w=600&q=80",
    readUrl: "https://www.gutenberg.org/files/35/35-h/35-h.htm",
    description: "A Victorian inventor builds a machine that carries him hundreds of thousands of years into the future, uncovering an unsettling vision of where humanity is headed."
  }
];


const GENRES = [...new Set(BOOKS.map(book => book.genre))];
