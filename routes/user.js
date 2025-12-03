const routes = require('express').Router();
const { getAllUsers, getUserById, createUser, updateUser, deleteUser} = require('../controller/user.js');
const { validateUserInput, logRequest, checkUserExists } = require('../middleware/user.js');

// Apply logging middleware to all routes
routes.use(logRequest);

routes.get('/users', getAllUsers);
routes.get('/users/:id', checkUserExists, getUserById);
routes.post('/users', validateUserInput, createUser);
routes.put('/users/:id', checkUserExists, validateUserInput, updateUser);
routes.delete('/users/:id', checkUserExists, deleteUser);

module.exports = routes;