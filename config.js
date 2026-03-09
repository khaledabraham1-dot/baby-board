// config.js
const CONFIG = {
    API_URL: 'http://localhost:3000', // À changer en production
    ADMIN_PASSWORD: 'baby2024',
    VERSION: '1.0.0'
};// Nettoyer les entrées utilisateur
function sanitizeInput(input) {
    const div = document.createElement('div');
    div.textContent = input;
    return div.innerHTML;
}

// Utiliser dans displayPosts
post.titre = sanitizeInput(post.titre);
post.description = sanitizeInput(post.description);