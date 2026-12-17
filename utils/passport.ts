import passport from 'passport';
const GoogleStrategy = require('passport-google-oauth2').Strategy;

passport.use(
	new GoogleStrategy(
		{
			clientID: GOOGLE_CLIENT_ID,
			clientSecret: GOOGLE_CLIENT_SECRET,
			callbackURL: 'http://yourdomain:3000/auth/google/callback',
			passReqToCallback: true,
		},
		function (request: any, accessToken: any, refreshToken: any, profile: any, done: any) {
			return done(null, profile);
		},
	),
);
