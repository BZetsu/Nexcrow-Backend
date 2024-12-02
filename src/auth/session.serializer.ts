import { Injectable } from '@nestjs/common';
import { PassportSerializer } from '@nestjs/passport';

@Injectable()
export class SessionSerializer extends PassportSerializer {
  serializeUser(user: any, done: (err: Error | null, user: any) => void): void {
    done(null, user); // Save the user information to the session
  }

  deserializeUser(user: any, done: (err: Error | null, user: any) => void): void {
    done(null, user); // Retrieve user information from the session
  }
}
