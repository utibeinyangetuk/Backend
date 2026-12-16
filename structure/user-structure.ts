export interface User {
	id?: number;
	name: string;
	email: string;
	password: string;
	delivery_address: string;
	role: 'admin' | 'user';
}
