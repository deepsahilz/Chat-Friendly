import jwt from 'jsonwebtoken';

const generateToken = (id) => {
  const payload = { id };
  const secretKey = process.env.JWT_SECRET;
  const expiresIn = '2h';
  return jwt.sign(payload, secretKey, { expiresIn });
};

export default generateToken;
