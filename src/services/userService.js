const userModel = require('../models/userModel');
const { ValidationError } = require('../utils/errors');

async function registerUser(userData) {
  const { email, name, password } = userData;
  
  if (!email || !name || !password) {
    throw new ValidationError('Email, name, and password are required');
  }
  
  // Check if user already exists
  const existingUser = await userModel.getUserByEmail(email);
  if (existingUser) {
    throw new ValidationError('User with this email already exists');
  }
  
  // Simple password hash (in production, use bcrypt)
  const hashedPassword = Buffer.from(password).toString('base64');
  
  return await userModel.createUser({
    email,
    name,
    password: hashedPassword
  });
}

module.exports = {
  registerUser
};
