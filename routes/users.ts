import express, { Request, Response } from 'express';
import pool from '../database/db';
import authMiddleware from '../middleware/authentication';
import { User } from '../structure/user-structure';
import { bcryptAsync } from '../utils/password_hash';
import GenerateToken from '../utils/token';
import { registerUserSchema } from '../utils/user_input_validator';

const router = express.Router();

//Adding a new user to the database
router.post('/', async (req: Request, res: Response) => {
	try {
		// Validate incoming request body
		const { error, value } = registerUserSchema.validate(req.body, {
			abortEarly: false,
			stripUnknown: true,
		});

		// Return validation errors if any
		if (error) {
			return res.status(400).json({
				message: 'Validation failed.',
				errors: error.details.map((detail) => detail.message),
			});
		}

		// Extract validated data
		const { name, email, password, delivery_address } = value;

		// Check if user already exists
		const existing_user = await pool.query(`SELECT id FROM users WHERE email = $1`, [email]);

		if (existing_user.rows.length > 0) {
			console.log({ message: 'User already exists.' });
			return res.status(409).json({
				message: 'User already exists.',
			});
		}

		// Hash password
		const hashedPass = await bcryptAsync.hash(password, 12);

		// Insert user into database
		const result = await pool.query(
			`INSERT INTO users
							(name, email, password, delivery_address, role)
					 VALUES ($1, $2, $3, $4, $5)
					 RETURNING id, name, email, delivery_address, role`,
			[name, email, hashedPass, delivery_address, 'user'],
		);

		// Generate JWT
		const token = GenerateToken({
			id: result.rows[0].id,
			name: result.rows[0].name,
			role: result.rows[0].role,
		});

		// log the user details to the console for debugging purposes
		console.log(result.rows[0]);

		return res.status(201).json({
			user: result.rows[0],
			token,
		});
	} catch (error) {
		console.error(error);
		return res.status(500).json({
			message: 'Server Error',
		});
	}
});

router.post('/login', async (req: Request, res: Response) => {
	try {
		const { email, password }: User = req.body;
		const result = await pool.query(`SELECT id, name, email, password, delivery_address, role FROM users WHERE email = $1`, [email]);
		if (result.rows.length === 0) {
			console.log('user not found.');
			return res.status(401).json({
				message: 'Invalid Credentials',
			});
		}

		const user = result.rows[0];
		const validatePassword = await bcryptAsync.compare(password, user.password);

		if (!validatePassword) {
			console.log('Invalid Credentials');
			return res.status(401).json({
				message: 'Invalid Credentials',
			});
		}

		//Generate token
		const token = GenerateToken({ id: user.id, name: user.name, role: user.role });
		return res.status(200).json({
			message: 'Login successful',
			// user: {
			// 	data: user,
			// },
			token,
		});
	} catch (error) {
		console.error(error);
		return res.status(500).json({
			message: 'Internal server error',
		});
	}
});

// Protected route to get the authenticated user's profile
router.get('/profile', authMiddleware, async (req: Request, res: Response) => {
	const user = res.locals.user; // Access the authenticated user from res.locals
	const result = await pool.query(`SELECT id, name, email, delivery_address, role FROM users where id = $1`, [user.id]);
	res.json({
		message: 'Protected route accessed successfully',
		user: result.rows[0],
	});
});
export default router;
