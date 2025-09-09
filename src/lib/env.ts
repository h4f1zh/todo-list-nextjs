// src/lib/env.ts
export function getAppUrl(): string {
  const appUrl = process.env.NEXT_PUBLIC_APP_URL;
  
  if (!appUrl) {
    console.warn('NEXT_PUBLIC_APP_URL is not defined. Using default: http://localhost:3000');
    return 'http://localhost:3000';
  }
  
  return appUrl;
}

export function getMongoUri(): string {
  const mongoUri = process.env.MONGODB_URI;
  
  if (!mongoUri) {
    throw new Error('MONGODB_URI is not defined in environment variables');
  }
  
  return mongoUri;
}