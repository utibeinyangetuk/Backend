import jwt, { SignOptions } from 'jsonwebtoken';
interface TokenPayload {
	id: number;
	name: string;
	role: string;
}
const JWT_SECRET = process.env.JWT_SECRET;
if (!JWT_SECRET) {
	throw new Error('JWT_SECRET is not defined in environment variables');
}
const GenerateToken = (user: TokenPayload): string => {
	const options: SignOptions = { expiresIn: '1h' };

	return jwt.sign(user, JWT_SECRET, options);
};
export default GenerateToken;
