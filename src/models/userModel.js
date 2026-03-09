const { readFile, writeFile } = require('../utils/fileHelper');

const USERS_FILE = 'users.json';

async function getAllUsers() {
  return await readFile(USERS_FILE);
}

async function getUserById(id) {
  const users = await getAllUsers();
  return users.find(u => u.id === id);
}

async function getUserByEmail(email) {
  const users = await getAllUsers();
  return users.find(u => u.email === email);
}

async function createUser(userData) {
  const users = await getAllUsers();
  const newUser = {
    id: Date.now().toString(),
    ...userData,
    createdAt: new Date().toISOString()
  };
  users.push(newUser);
  await writeFile(USERS_FILE, users);
  return newUser;
}

module.exports = {
  getAllUsers,
  getUserById,
  getUserByEmail,
  createUser
};
