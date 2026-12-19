import dotenv from 'dotenv';
dotenv.config();

// ── Security guard: refuse to start with a weak/missing JWT secret ──────
// Fails closed in every environment except tests: the known dev fallback
// below must never be usable to forge tokens, whatever NODE_ENV is set to.
const KNOWN_DEV_JWT_SECRET = 'dev-only-insecure-jwt-secret-do-not-use-in-prod';
const rawJwtSecret = process.env.JWT_SECRET;
if (process.env.NODE_ENV !== 'test') {
  if (!rawJwtSecret || rawJwtSecret.length < 32 || rawJwtSecret === KNOWN_DEV_JWT_SECRET) {
    throw new Error(
      '[SECURITY] JWT_SECRET is missing, too short (< 32 chars), or the known dev fallback. ' +
      'Set a cryptographically random secret (>= 32 chars) before starting.'
    );
  }
}

export const config = {
  // Server
  port: parseInt(process.env.PORT || '5000', 10),
  nodeEnv: process.env.NODE_ENV || 'development',

  // Database
  mongoUri: process.env.MONGO_URI || 'mongodb://localhost:27017/qa-portfolio',

  // JWT
  jwtSecret: rawJwtSecret || KNOWN_DEV_JWT_SECRET,
  jwtExpiry: process.env.JWT_EXPIRY || '7d',

  // reCAPTCHA
  recaptcha: {
    secretKey: process.env.RECAPTCHA_SECRET_KEY || '',
    verifyUrl: 'https://www.google.com/recaptcha/api/siteverify',
    enabled: process.env.RECAPTCHA_ENABLED !== 'false', // set to 'false' in dev
  },

  // CORS
  cors: {
    origin: process.env.FRONTEND_URL || 'http://localhost:3000',
  },

  // Security
  bcryptRounds: 12,

  // Rate limiting
  rateLimit: {
    login: {
      windowMs: 15 * 60 * 1000, // 15 minutes
      max: 5,
    },
    contact: {
      windowMs: 10 * 60 * 1000, // 10 minutes
      max: 3,
    },
    general: {
      windowMs: 60 * 1000,
      max: 100,
    },
  },

  // Cloudinary
  cloudinary: {
    cloudName: (process.env.CLOUDINARY_CLOUD_NAME || '').trim(),
    apiKey: (process.env.CLOUDINARY_API_KEY || '').trim(),
    apiSecret: (process.env.CLOUDINARY_API_SECRET || '').trim(),
  },

  // Email / Nodemailer (optional for contact form)
  email: {
    host: process.env.EMAIL_HOST || '',
    port: parseInt(process.env.EMAIL_PORT || '587', 10),
    user: process.env.EMAIL_USER || '',
    pass: process.env.EMAIL_PASS || '',
    from: process.env.EMAIL_FROM || 'noreply@portfolio.com',
    to: process.env.EMAIL_TO || '',
  },
};
