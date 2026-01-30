import { registerAs } from '@nestjs/config';

export default registerAs('redis', () => {
  const upstashUrl = process.env.UPSTASH_REDIS_REST_URL;
  const upstashToken = process.env.UPSTASH_REDIS_REST_TOKEN;

  if (upstashUrl && upstashToken) {
    // Upstash Redis (Free - Recommended for Render)
    return {
      type: 'upstash',
      url: upstashUrl,
      token: upstashToken,
    };
  }

  // Fallback to local Redis (development)
  return {
    type: 'standard',
    host: process.env.REDIS_HOST || 'localhost',
    port: parseInt(process.env.REDIS_PORT, 10) || 6379,
    password: process.env.REDIS_PASSWORD,
  };
});
