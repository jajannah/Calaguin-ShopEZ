const mongoose = require('mongoose');
const User = require('./User');

// In standard e-commerce databases, Admins are stored in the same 'users' collection 
// with the role field set to 'admin'. This ensures seamless authentication and prevents 
// data fragmentation. We export the User model under the Admin namespace to maintain MVC patterns.
module.exports = User;
