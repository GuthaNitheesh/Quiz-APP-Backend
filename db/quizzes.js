const { v4: uuid } = require("uuid");

const quizzes = {
    data: [
        // 1st Quiz Card --> will have title, category, description, quiz,
        {
            id: uuid(),
            category: "marvel",
            image: "https://parade.com/.image/c_limit%2Ccs_srgb%2Cq_auto:good%2Cw_700/MTkwNTgwOTkzMTk0MDc1MjYx/marvel-quiz-copy.webp",
            title: "Marvel",
            description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Aenean tristique quis nunc eget rutrum",
            quiz: [
                //1st question and options
                {
                    id: uuid(),
                    question: "Black Panther is set in which fictional country?",
                    options: [
                        { id: uuid(), option: "Wakanda", isCorrect: true },
                        { id: uuid(), option: "Takanda", isCorrect: false },
                        { id: uuid(), option: "Zakanda", isCorrect: false },
                        { id: uuid(), option: "Jakanda", isCorrect: false }
                    ]
                },
                //2nd question and options
                {
                    id: uuid(),
                    question: "Who rescued Tony Stark and Nebula from space?",
                    options: [
                        { id: uuid(), option: "Captain America", isCorrect: false },
                        { id: uuid(), option: "Captain Marvel", isCorrect: true },
                        { id: uuid(), option: "Thor", isCorrect: false },
                        { id: uuid(), option: "Hulk", isCorrect: false }
                    ]
                },
                //3rd question and options
                {
                    id: uuid(),
                    question: "Thor's Mjolnir is made from the metal of a dying ___?",
                    options: [
                        { id: uuid(), option: "Nebula", isCorrect: false },
                        { id: uuid(), option: "Moon", isCorrect: false },
                        { id: uuid(), option: "Star", isCorrect: true },
                        { id: uuid(), option: "Sun", isCorrect: false }
                    ]
                },
                //4th question and options
                {
                    id: uuid(),
                    question: "What did Thor say about Jane Foster's catchphrase?",
                    options: [
                        { id: uuid(), option: "It's Crap", isCorrect: false },
                        { id: uuid(), option: "That's Bullshit", isCorrect: false },
                        { id: uuid(), option: "What ever", isCorrect: false },
                        { id: uuid(), option: "It's perfect", isCorrect: true }
                    ]
                },
            ]
        },
        //2nd quiz
        {
            id: uuid(),
            category: "dc",
            image: "https://media.proprofs.com/images/QM/user_images/2503852/New%20Project%20(56)(110).jpg",
            title: "DC",
            description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Aenean tristique quis nunc eget rutrum",
            quiz: [
                {
                    id: uuid(),
                    question: "What was Wonder Woman originally named?",
                    options: [
                        { id: uuid(), option: "Anita", isCorrect: false },
                        { id: uuid(), option: "Suprema", isCorrect: true },
                        { id: uuid(), option: "Mishita", isCorrect: false },
                        { id: uuid(), option: "None", isCorrect: false }
                    ]
                },
                {
                    id: uuid(),
                    question: "Which supervillain was once the Iranian Ambassador to the U.N.?",
                    options: [
                        { id: uuid(), option: "Wonder Man", isCorrect: false },
                        { id: uuid(), option: "Superman", isCorrect: false },
                        { id: uuid(), option: "The Joker", isCorrect: true },
                        { id: uuid(), option: "Batman", isCorrect: false }
                    ]
                },
                {
                    id: uuid(),
                    question: "What is batman's favorite food?",
                    options: [
                        { id: uuid(), option: "Chicken Salad", isCorrect: false },
                        { id: uuid(), option: "Turkey Roast", isCorrect: false },
                        { id: uuid(), option: "Goat Ribbs", isCorrect: false },
                        { id: uuid(), option: "Mulligatawny soup", isCorrect: true }
                    ]
                },
                {
                    id: uuid(),
                    question: "In how many seconds can Green Arrow shoot and reload?",
                    options: [
                        { id: uuid(), option: "Two and a half seconds", isCorrect: true },
                        { id: uuid(), option: "Two seconds", isCorrect: false },
                        { id: uuid(), option: "One seconds", isCorrect: false },
                        { id: uuid(), option: "One and a half seconds", isCorrect: false }
                    ]
                },
            ]
        },
        {
            id: uuid(),
            category: "book",
            image: "https://thumbs.dreamstime.com/b/kids-reading-books-fantasy-library-two-children-long-surreal-wooden-chairs-papers-flying-around-them-45107111.jpg",
            title: "Books",
            description: "Test your knowledge on various books and literature.",
            quiz: [
                {
                    id: uuid(),
                    question: "Who wrote 'Pride and Prejudice'?",
                    options: [
                        { id: uuid(), option: "Jane Austen", isCorrect: true },
                        { id: uuid(), option: "Charlotte Bronte", isCorrect: false },
                        { id: uuid(), option: "J.K. Rowling", isCorrect: false },
                        { id: uuid(), option: "Mark Twain", isCorrect: false }
                    ]
                },
                {
                    id: uuid(),
                    question: "Which book features the character 'Gandalf'?",
                    options: [
                        { id: uuid(), option: "The Hobbit", isCorrect: true },
                        { id: uuid(), option: "Harry Potter", isCorrect: false },
                        { id: uuid(), option: "Percy Jackson", isCorrect: false },
                        { id: uuid(), option: "Game of Thrones", isCorrect: false }
                    ]
                },
                {
                    id: uuid(),
                    question: "Who wrote '1984'?",
                    options: [
                        { id: uuid(), option: "George Orwell", isCorrect: true },
                        { id: uuid(), option: "Aldous Huxley", isCorrect: false },
                        { id: uuid(), option: "Ray Bradbury", isCorrect: false },
                        { id: uuid(), option: "J.R.R. Tolkien", isCorrect: false }
                    ]
                },
                {
                    id: uuid(),
                    question: "The book 'To Kill a Mockingbird' was written by?",
                    options: [
                        { id: uuid(), option: "Harper Lee", isCorrect: true },
                        { id: uuid(), option: "F. Scott Fitzgerald", isCorrect: false },
                        { id: uuid(), option: "Ernest Hemingway", isCorrect: false },
                        { id: uuid(), option: "John Steinbeck", isCorrect: false }
                    ]
                },
                {
                    id: uuid(),
                    question: "Which author created Sherlock Holmes?",
                    options: [
                        { id: uuid(), option: "Arthur Conan Doyle", isCorrect: true },
                        { id: uuid(), option: "Agatha Christie", isCorrect: false },
                        { id: uuid(), option: "Edgar Allan Poe", isCorrect: false },
                        { id: uuid(), option: "Dan Brown", isCorrect: false }
                    ]
                }
            ]
        },
        {
            id: uuid(),
            category: "comics",
            image: "https://m.media-amazon.com/images/I/91Zjj6RHzbL._UF1000,1000_QL80_.jpg",
            title: "Comics",
            description: "Challenge yourself with comics and superheroes trivia.",
            quiz: [
                {
                    id: uuid(),
                    question: "Which comic book features the X-Men?",
                    options: [
                        { id: uuid(), option: "Marvel", isCorrect: true },
                        { id: uuid(), option: "DC", isCorrect: false },
                        { id: uuid(), option: "Image Comics", isCorrect: false },
                        { id: uuid(), option: "Dark Horse", isCorrect: false }
                    ]
                },
                {
                    id: uuid(),
                    question: "Who is the alter ego of Spider-Man?",
                    options: [
                        { id: uuid(), option: "Peter Parker", isCorrect: true },
                        { id: uuid(), option: "Clark Kent", isCorrect: false },
                        { id: uuid(), option: "Bruce Wayne", isCorrect: false },
                        { id: uuid(), option: "Tony Stark", isCorrect: false }
                    ]
                },
                {
                    id: uuid(),
                    question: "The Joker is the nemesis of?",
                    options: [
                        { id: uuid(), option: "Batman", isCorrect: true },
                        { id: uuid(), option: "Superman", isCorrect: false },
                        { id: uuid(), option: "Wonder Woman", isCorrect: false },
                        { id: uuid(), option: "Flash", isCorrect: false }
                    ]
                },
                {
                    id: uuid(),
                    question: "Iron Man is a member of?",
                    options: [
                        { id: uuid(), option: "Avengers", isCorrect: true },
                        { id: uuid(), option: "Justice League", isCorrect: false },
                        { id: uuid(), option: "X-Men", isCorrect: false },
                        { id: uuid(), option: "Fantastic Four", isCorrect: false }
                    ]
                },
                {
                    id: uuid(),
                    question: "Wonder Woman is from which fictional island?",
                    options: [
                        { id: uuid(), option: "Themyscira", isCorrect: true },
                        { id: uuid(), option: "Atlantis", isCorrect: false },
                        { id: uuid(), option: "Krypton", isCorrect: false },
                        { id: uuid(), option: "Genosha", isCorrect: false }
                    ]
                }
            ]
        },
        {
            id: uuid(),
            category: "history",
            image: "https://img.freepik.com/free-photo/set-pirate-artifacts-bounty_23-2150937931.jpg?semt=ais_hybrid&w=740&q=80",
            title: "History",
            description: "Uncover the past with questions on world history.",
            quiz: [
                {
                    id: uuid(),
                    question: "In which year did the United States declare its independence?",
                    options: [
                        { id: uuid(), option: "1776", isCorrect: true },
                        { id: uuid(), option: "1789", isCorrect: false },
                        { id: uuid(), option: "1812", isCorrect: false },
                        { id: uuid(), option: "1774", isCorrect: false }
                    ]
                },
                {
                    id: uuid(),
                    question: "Who was the first emperor of Rome?",
                    options: [
                        { id: uuid(), option: "Augustus", isCorrect: true },
                        { id: uuid(), option: "Julius Caesar", isCorrect: false },
                        { id: uuid(), option: "Nero", isCorrect: false },
                        { id: uuid(), option: "Constantine", isCorrect: false }
                    ]
                },
                {
                    id: uuid(),
                    question: "The ancient city of Pompeii was destroyed by the eruption of which volcano?",
                    options: [
                        { id: uuid(), option: "Mount Vesuvius", isCorrect: true },
                        { id: uuid(), option: "Mount Etna", isCorrect: false },
                        { id: uuid(), option: "Mount Fuji", isCorrect: false },
                        { id: uuid(), option: "Krakatoa", isCorrect: false }
                    ]
                },
                {
                    id: uuid(),
                    question: "Who was the queen of ancient Egypt, famous for her relationships with Julius Caesar and Mark Antony?",
                    options: [
                        { id: uuid(), option: "Cleopatra", isCorrect: true },
                        { id: uuid(), option: "Nefertiti", isCorrect: false },
                        { id: uuid(), option: "Hatshepsut", isCorrect: false },
                        { id: uuid(), option: "Ankhesenamun", isCorrect: false }
                    ]
                },
                {
                    id: uuid(),
                    question: "The Great Wall of China was originally built to protect against invasions from which group?",
                    options: [
                        { id: uuid(), option: "Mongols", isCorrect: true },
                        { id: uuid(), option: "Huns", isCorrect: false },
                        { id: uuid(), option: "Manchu", isCorrect: false },
                        { id: uuid(), option: "Jurchens", isCorrect: false }
                    ]
                }
            ]
        },
        {
            id: uuid(),
            category: "maths",
            image: "https://www.thoughtco.com/thmb/6_xRFqtw0KJkS_CIJjd30moYDEM=/1500x0/filters:no_upscale():max_bytes(150000):strip_icc()/GettyImages-130895397-57a530aa5f9b58974ab7a0cb.jpg",
            title: "Mathematics",
            description: "Count on your skills with these math questions.",
            quiz: [
                {
                    id: uuid(),
                    question: "What is the value of Pi (π) to two decimal places?",
                    options: [
                        { id: uuid(), option: "3.14", isCorrect: true },
                        { id: uuid(), option: "3.16", isCorrect: false },
                        { id: uuid(), option: "3.24", isCorrect: false },
                        { id: uuid(), option: "3.04", isCorrect: false }
                    ]
                },
                {
                    id: uuid(),
                    question: "What is the square root of 144?",
                    options: [
                        { id: uuid(), option: "12", isCorrect: true },
                        { id: uuid(), option: "11", isCorrect: false },
                        { id: uuid(), option: "13", isCorrect: false },
                        { id: uuid(), option: "14", isCorrect: false }
                    ]
                },
                {
                    id: uuid(),
                    question: "What is 7 multiplied by 8?",
                    options: [
                        { id: uuid(), option: "56", isCorrect: true },
                        { id: uuid(), option: "49", isCorrect: false },
                        { id: uuid(), option: "64", isCorrect: false },
                        { id: uuid(), option: "72", isCorrect: false }
                    ]
                },
                {
                    id: uuid(),
                    question: "What is the formula for the area of a circle?",
                    options: [
                        { id: uuid(), option: "πr²", isCorrect: true },
                        { id: uuid(), option: "2πr", isCorrect: false },
                        { id: uuid(), option: "πd", isCorrect: false },
                        { id: uuid(), option: "1/2bh", isCorrect: false }
                    ]
                },
                {
                    id: uuid(),
                    question: "How many sides does a hexagon have?",
                    options: [
                        { id: uuid(), option: "6", isCorrect: true },
                        { id: uuid(), option: "5", isCorrect: false },
                        { id: uuid(), option: "7", isCorrect: false },
                        { id: uuid(), option: "8", isCorrect: false }
                    ]
                }
            ]
        },
        {
            id: uuid(),
            category: "science",
            image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSw1tj_eAaygE9h76KDrFhwGHKbXFlSyFDRkQ&s",
            title: "Science",
            description: "Explore the world with questions on biology, chemistry, and physics.",
            quiz: [
                {
                    id: uuid(),
                    question: "What is the chemical symbol for gold?",
                    options: [
                        { id: uuid(), option: "Au", isCorrect: true },
                        { id: uuid(), option: "Ag", isCorrect: false },
                        { id: uuid(), option: "Fe", isCorrect: false },
                        { id: uuid(), option: "Pb", isCorrect: false }
                    ]
                },
                {
                    id: uuid(),
                    question: "Which planet is known as the 'Red Planet'?",
                    options: [
                        { id: uuid(), option: "Mars", isCorrect: true },
                        { id: uuid(), option: "Jupiter", isCorrect: false },
                        { id: uuid(), option: "Venus", isCorrect: false },
                        { id: uuid(), option: "Mercury", isCorrect: false }
                    ]
                },
                {
                    id: uuid(),
                    question: "What is the largest organ in the human body?",
                    options: [
                        { id: uuid(), option: "Skin", isCorrect: true },
                        { id: uuid(), option: "Liver", isCorrect: false },
                        { id: uuid(), option: "Heart", isCorrect: false },
                        { id: uuid(), option: "Brain", isCorrect: false }
                    ]
                },
                {
                    id: uuid(),
                    question: "What force keeps planets in orbit around the sun?",
                    options: [
                        { id: uuid(), option: "Gravity", isCorrect: true },
                        { id: uuid(), option: "Magnetism", isCorrect: false },
                        { id: uuid(), option: "Friction", isCorrect: false },
                        { id: uuid(), option: "Centrifugal force", isCorrect: false }
                    ]
                },
                {
                    id: uuid(),
                    question: "What is the boiling point of water in Celsius?",
                    options: [
                        { id: uuid(), option: "100°C", isCorrect: true },
                        { id: uuid(), option: "0°C", isCorrect: false },
                        { id: uuid(), option: "50°C", isCorrect: false },
                        { id: uuid(), option: "212°C", isCorrect: false }
                    ]
                }
            ]
        },
        {
            id: uuid(),
            category: "sports",
            image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSHkGTEe51wNGOhs0OMf9TLpP3gkxXvzslv0w&s",
            title: "Sports",
            description: "Score big with questions on various sports and athletes.",
            quiz: [
                {
                    id: uuid(),
                    question: "How many players are on a standard soccer team on the field?",
                    options: [
                        { id: uuid(), option: "11", isCorrect: true },
                        { id: uuid(), option: "10", isCorrect: false },
                        { id: uuid(), option: "9", isCorrect: false },
                        { id: uuid(), option: "12", isCorrect: false }
                    ]
                },
                {
                    id: uuid(),
                    question: "Which country won the first-ever FIFA World Cup in 1930?",
                    options: [
                        { id: uuid(), option: "Uruguay", isCorrect: true },
                        { id: uuid(), option: "Brazil", isCorrect: false },
                        { id: uuid(), option: "Italy", isCorrect: false },
                        { id: uuid(), option: "Argentina", isCorrect: false }
                    ]
                },
                {
                    id: uuid(),
                    question: "Which sport is known as the 'king of sports'?",
                    options: [
                        { id: uuid(), option: "Soccer", isCorrect: true },
                        { id: uuid(), option: "Basketball", isCorrect: false },
                        { id: uuid(), option: "Tennis", isCorrect: false },
                        { id: uuid(), option: "Baseball", isCorrect: false }
                    ]
                },
                {
                    id: uuid(),
                    question: "In what year were the first modern Olympic Games held?",
                    options: [
                        { id: uuid(), option: "1896", isCorrect: true },
                        { id: uuid(), option: "1900", isCorrect: false },
                        { id: uuid(), option: "1904", isCorrect: false },
                        { id: uuid(), option: "1888", isCorrect: false }
                    ]
                },
                {
                    id: uuid(),
                    question: "What is the highest possible score in a single frame of ten-pin bowling?",
                    options: [
                        { id: uuid(), option: "30", isCorrect: true },
                        { id: uuid(), option: "10", isCorrect: false },
                        { id: uuid(), option: "20", isCorrect: false },
                        { id: uuid(), option: "15", isCorrect: false }
                    ]
                }
            ]
        },
        {
            id: uuid(),
            category: "tech",
            image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT5q8QTOBqv5D2IiYT-H2zuXNe-ostEiw9rHw&s",
            title: "Technology",
            description: "Stay up-to-date with the latest tech trivia.",
            quiz: [
                {
                    id: uuid(),
                    question: "What does 'HTTP' stand for?",
                    options: [
                        { id: uuid(), option: "HyperText Transfer Protocol", isCorrect: true },
                        { id: uuid(), option: "HyperText Technology Protocol", isCorrect: false },
                        { id: uuid(), option: "High Transfer Technology Protocol", isCorrect: false },
                        { id: uuid(), option: "Hyperlink Transfer Protocol", isCorrect: false }
                    ]
                },
                {
                    id: uuid(),
                    question: "Who is known as the co-founder of Microsoft?",
                    options: [
                        { id: uuid(), option: "Bill Gates", isCorrect: true },
                        { id: uuid(), option: "Steve Jobs", isCorrect: false },
                        { id: uuid(), option: "Mark Zuckerberg", isCorrect: false },
                        { id: uuid(), option: "Jeff Bezos", isCorrect: false }
                    ]
                },
                {
                    id: uuid(),
                    question: "What is a 'bug' in computer programming?",
                    options: [
                        { id: uuid(), option: "An error or defect", isCorrect: true },
                        { id: uuid(), option: "A type of virus", isCorrect: false },
                        { id: uuid(), option: "A feature", isCorrect: false },
                        { id: uuid(), option: "A type of software", isCorrect: false }
                    ]
                },
                {
                    id: uuid(),
                    question: "What does 'CPU' stand for?",
                    options: [
                        { id: uuid(), option: "Central Processing Unit", isCorrect: true },
                        { id: uuid(), option: "Computer Personal Unit", isCorrect: false },
                        { id: uuid(), option: "Central Personal Utility", isCorrect: false },
                        { id: uuid(), option: "Control Processing Unit", isCorrect: false }
                    ]
                },
                {
                    id: uuid(),
                    question: "What is the name of the first-ever computer programmer?",
                    options: [
                        { id: uuid(), option: "Ada Lovelace", isCorrect: true },
                        { id: uuid(), option: "Charles Babbage", isCorrect: false },
                        { id: uuid(), option: "Alan Turing", isCorrect: false },
                        { id: uuid(), option: "Bill Gates", isCorrect: false }
                    ]
                }
            ]
        },
        {
            id: uuid(),
            category: "vehicle",
            image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS8mfeE32T4gsGyef5YVNcvmpgxuEcAZ83cCg&s",
            title: "Vehicles",
            description: "Rev up your engines for questions about cars, planes, and more.",
            quiz: [
                {
                    id: uuid(),
                    question: "Which car company produces the 'Mustang'?",
                    options: [
                        { id: uuid(), option: "Ford", isCorrect: true },
                        { id: uuid(), option: "Chevrolet", isCorrect: false },
                        { id: uuid(), option: "Dodge", isCorrect: false },
                        { id: uuid(), option: "Toyota", isCorrect: false }
                    ]
                },
                {
                    id: uuid(),
                    question: "What does 'BMW' stand for?",
                    options: [
                        { id: uuid(), option: "Bayerische Motoren Werke", isCorrect: true },
                        { id: uuid(), option: "British Motor Works", isCorrect: false },
                        { id: uuid(), option: "Benz Motor Works", isCorrect: false },
                        { id: uuid(), option: "Bavarian Motor Vehicles", isCorrect: false }
                    ]
                },
                {
                    id: uuid(),
                    question: "The first successful gasoline-powered automobile was invented by?",
                    options: [
                        { id: uuid(), option: "Karl Benz", isCorrect: true },
                        { id: uuid(), option: "Henry Ford", isCorrect: false },
                        { id: uuid(), option: "Nikolaus Otto", isCorrect: false },
                        { id: uuid(), option: "Rudolf Diesel", isCorrect: false }
                    ]
                },
                {
                    id: uuid(),
                    question: "Which of these is not a real car brand?",
                    options: [
                        { id: uuid(), option: "Stellantis", isCorrect: true },
                        { id: uuid(), option: "Subaru", isCorrect: false },
                        { id: uuid(), option: "Genesis", isCorrect: false },
                        { id: uuid(), option: "Bugatti", isCorrect: false }
                    ]
                },
                {
                    id: uuid(),
                    question: "What does 'EV' stand for?",
                    options: [
                        { id: uuid(), option: "Electric Vehicle", isCorrect: true },
                        { id: uuid(), option: "Engine Vehicle", isCorrect: false },
                        { id: uuid(), option: "Energy Vehicle", isCorrect: false },
                        { id: uuid(), option: "Efficient Vehicle", isCorrect: false }
                    ]
                }
            ]
        }
    ]
};

module.exports = quizzes;