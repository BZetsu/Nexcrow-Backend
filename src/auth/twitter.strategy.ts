import { Injectable } from '@nestjs/common';
import { PassportStrategy } from '@nestjs/passport';
import { Strategy } from 'passport-twitter';
import { BASE_URL, TWITTER_CONSUMER_KEY, TWITTER_CONSUMER_SECRET } from 'src/common/configs';

@Injectable()
export class TwitterStrategy extends PassportStrategy(Strategy, 'twitter') {
  constructor() {
    super({
      consumerKey: TWITTER_CONSUMER_KEY,
      consumerSecret: TWITTER_CONSUMER_SECRET,
      callbackURL: `https://new-nexus-platform-backend.onrender.com/api/v1/auth/twitter/callback`,
    });
  }

  async validate(token: string, tokenSecret: string, profile: any) {
    const { id, username, displayName, photos } = profile;

    const user = {
      id,
      username,
      displayName,
      photo: photos?.[0]?.value,
    };

    return user; // Attach this user object to the session
  }
}
