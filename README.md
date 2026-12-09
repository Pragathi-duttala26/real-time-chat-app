# ConnectChat - Real-Time Chat Application

## Overview

ConnectChat is a web-based messaging application that allows users to communicate instantly in separate chat rooms. It demonstrates real-time client-server communication using Socket.IO.

## Features

- Real-time messaging between multiple users
- Custom usernames and chat rooms
- Live online user list and user count
- Message timestamps
- User join and leave notifications
- Responsive dark-themed interface

## Technologies Used

- Node.js
- Express.js
- Socket.IO
- JavaScript
- HTML5
- CSS3

## Installation

Clone the repository:

    git clone https://github.com/Pragathi-duttala26/real-time-chat-app.git

Navigate to the project directory:

    cd real-time-chat-app

Install dependencies:

    npm install

Start the server:

    npm start

Open http://localhost:3000 in your browser.

## How to Use

1. Enter a username and room name.
2. Click Join Chat.
3. Open another browser tab and join the same room.
4. Send and receive messages in real time.
5. View connected users in the sidebar.

## Project Structure

    real-time-chat-app/
    |-- public/
    |   |-- index.html
    |   |-- style.css
    |   |-- chat.js
    |-- server.js
    |-- package.json
    |-- package-lock.json
    |-- README.md

## Testing

The application was manually tested using two browser tabs.

- Sending and receiving messages: Passed
- Online user list: Passed
- Live user count: Passed
- Message timestamps: Passed
- User join notifications: Passed

## Future Improvements

- User authentication
- Persistent message history
- Private messaging
- File sharing
- Typing indicators

## Limitations

The application runs locally and does not permanently store messages or authenticate users.

## Development

Pragathi Reddy Duttala

Developed with AI-assisted starter code, implementation guidance, and manual testing.
