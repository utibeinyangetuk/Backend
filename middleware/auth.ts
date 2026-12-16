import jwt from 'jsonwebtoken'
import { NextFunction, Request, Response } from 'express';
const authMiddleware = (req: Request, res: Response, next: NextFunction) => {
	const authHeader = req.headers.authorization;
	console.log(authHeader);
	if (!authHeader || authHeader.startsWith('Bearer --> ')) {
		return res.status(401).json({
			message: 'Authorization token required',
		});
	}
	const token = authHeader.split(' ')[1];
  jwt.verify(token)
};
export default authMiddleware;
