CREATE TABLE chatbot (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_message VARCHAR(255),
    bot_response VARCHAR(255)
);

-- Använde AI
INSERT INTO chatbot (user_message, bot_response) VALUES ('hi', 'Hello! How can I help you?');
INSERT INTO chatbot (user_message, bot_response) VALUES ('hello', 'Hi there! What can I do for you?');
INSERT INTO chatbot (user_message, bot_response) VALUES ('bye', 'Goodbye! Have a great day!');
INSERT INTO chatbot (user_message, bot_response) VALUES ('thanks', 'You are welcome!');
INSERT INTO chatbot (user_message, bot_response) VALUES ('how are you', 'I am doing well, thank you! How about you?');
INSERT INTO chatbot (user_message, bot_response) VALUES ('what is your name', 'I am a chatbot assistant.');
INSERT INTO chatbot (user_message, bot_response) VALUES ('help', 'How can I assist you today?');
INSERT INTO chatbot (user_message, bot_response) VALUES ('time', 'I am sorry, I do not have access to the current time.');
INSERT INTO chatbot (user_message, bot_response) VALUES ('weather', 'I can not check the weather, but you can use a weather app.');
INSERT INTO chatbot (user_message, bot_response) VALUES ('joke', 'Why did the scarecrow win an award? Because he was outstanding in his field!');
