import { NextFunction, Request, Response } from 'express';
import jwt, { JwtPayload } from 'jsonwebtoken';

interface AuthPayload extends JwtPayload {
	id: number;
	name: string;
	role: string;
}
const authMiddleware = (req: Request, res: Response, next: NextFunction) => {
	const authHeader = req.headers.authorization; // Get the Authorization header from the request
	console.log(authHeader);
	if (!authHeader || !authHeader.startsWith('Bearer ')) {
		return res.status(401).json({ message: 'Authorization token required!' });
	}
	const token: string = authHeader.split(' ')[1]; // Extract the token from the Authorization header
	try {
		const decodedUser = jwt.verify(token, process.env.JWT_SECRET as string) as AuthPayload;
		res.locals.user = decodedUser; // Store the decoded user information in res.locals for later use
		next(); //always call next() to pass control to the next middleware or route handler
	} catch (error) {
		if (error instanceof jwt.TokenExpiredError) {
			return res.status(401).json({ message: 'Token has expired!' });
		}
		return res.status(401).json({ message: 'Invalid or expired token!' });
	}
};

export default authMiddleware;
