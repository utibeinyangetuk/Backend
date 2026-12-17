import passport from 'passport';
import router from '../routes/users';

router.get('/google', passport.authenticate('google', { scope: ['email', 'profile'] }));

// router.get(
// 	'/auth/google/callback',
// 	passport.authenticate('google', {
// 		successRedirect: '/auth/google/success',
// 		failureRedirect: '/auth/google/failure',
// 	}),
// );

export default router;
