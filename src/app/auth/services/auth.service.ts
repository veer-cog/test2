import { Injectable } from '@angular/core';
import { Observable, of, throwError } from 'rxjs';
import { delay } from 'rxjs/operators';

@Injectable({ providedIn: 'root' })
export class AuthService {

  login(data: { email: string; password: string }): Observable<boolean> {
    if (data.email === 'admin@test.com' && data.password === 'admin') {
      return of(true).pipe(delay(800));
    }
    return throwError(() => 'Invalid credentials').pipe(delay(800));
  }

  signup(data: any): Observable<boolean> {
    return of(true).pipe(delay(1000));
  }

  forgotPassword(email: string): Observable<boolean> {
    return of(true).pipe(delay(1000));
  }
}
