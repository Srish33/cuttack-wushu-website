import dns from 'node:dns';
import mongoose from 'mongoose';

/**
 * Connects to MongoDB via Mongoose.
 * Optionally configures explicit DNS resolvers when DNS_SERVERS is provided
 * (useful on local networks where Node SRV resolution falls back to 127.0.0.1).
 */
export async function connectDB(uri: string, dnsServersCsv = ''): Promise<void> {
  if (!uri) {
    throw new Error('MONGODB_URI is missing. Check server/.env');
  }

  const servers = dnsServersCsv
    .split(',')
    .map((s) => s.trim())
    .filter(Boolean);

  if (servers.length > 0) {
    dns.setServers(servers);
  }

  // Avoid duplicate connections when called more than once (e.g. tests, watch reloads).
  if (mongoose.connection.readyState === 1 || mongoose.connection.readyState === 2) {
    return;
  }

  await mongoose.connect(uri, { serverSelectionTimeoutMS: 10000 });
  console.log(`Database connected: ${mongoose.connection.name}`);
}

export async function disconnectDB(): Promise<void> {
  if (mongoose.connection.readyState !== 0) {
    await mongoose.disconnect();
  }
}
