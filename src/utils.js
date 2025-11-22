// src/utils.js
function getGreeting(name = 'World') {
    return `Hello, ${name}! This is a simple utility function.`;
}

module.exports = {
    getGreeting
};