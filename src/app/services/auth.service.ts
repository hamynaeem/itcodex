import { Injectable, inject } from '@angular/core';
import {
  Auth,
  signInWithEmailAndPassword,
  signOut,
  user,
  User as FirebaseUser,
  UserCredential,
} from '@angular/fire/auth';
import { Firestore, doc, getDoc, setDoc } from '@angular/fire/firestore';
import { Observable, from, map, of, switchMap, catchError } from 'rxjs';

export interface UserProfile {
  uid: string;
  email: string;
  displayName?: string;
  role?: 'admin' | 'user';
  createdAt?: Date;
  updatedAt?: Date;
}

export interface AuthResult {
  success: boolean;
  message: string;
  user?: FirebaseUser;
  error?: any;
}

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  private readonly auth = inject(Auth);
  private readonly firestore = inject(Firestore);

  readonly user$: Observable<FirebaseUser | null> = user(this.auth);

  /**
   * Sign in an existing authorized user with email and password.
   * Public self-registration for admin access is intentionally disabled for security.
   */
  async signIn(email: string, password: string): Promise<AuthResult> {
    try {
      const userCredential: UserCredential = await signInWithEmailAndPassword(
        this.auth,
        email.trim(),
        password
      );
      return {
        success: true,
        message: 'Signed in successfully.',
        user: userCredential.user,
      };
    } catch (error: any) {
      return {
        success: false,
        message: this.getErrorMessage(error),
        error,
      };
    }
  }

  async signOutUser(): Promise<AuthResult> {
    try {
      await signOut(this.auth);
      return {
        success: true,
        message: 'Signed out successfully.',
      };
    } catch (error: any) {
      return {
        success: false,
        message: 'Could not sign out. Please try again.',
        error,
      };
    }
  }

  isAuthenticated(): Observable<boolean> {
    return this.user$.pipe(map((u) => !!u));
  }

  /**
   * Checks whether the signed-in user holds admin privileges via:
   * 1. Firebase Auth custom claim (`admin: true`), OR
   * 2. A server-managed document at `admins/{uid}` with `role === 'admin'`.
   *
   * Security note: Firestore Security Rules must enforce the same check server-side.
   */
  async checkAdminStatus(firebaseUser: FirebaseUser | null): Promise<boolean> {
    if (!firebaseUser) {
      return false;
    }

    try {
      const tokenResult = await firebaseUser.getIdTokenResult();
      if (tokenResult.claims['admin'] === true) {
        return true;
      }
    } catch {
      // Continue to Firestore fallback check
    }

    try {
      const adminRef = doc(this.firestore, 'admins', firebaseUser.uid);
      const adminSnap = await getDoc(adminRef);
      if (adminSnap.exists()) {
        const data = adminSnap.data() as { role?: string; active?: boolean };
        return data.role === 'admin' && data.active !== false;
      }
    } catch {
      // Denied by rules or unavailable -> not admin
    }

    return false;
  }

  isAdmin$(): Observable<boolean> {
    return this.user$.pipe(
      switchMap((u) => (u ? from(this.checkAdminStatus(u)) : of(false))),
      catchError(() => of(false))
    );
  }

  async getUserProfile(uid: string): Promise<UserProfile | null> {
    try {
      const userDocRef = doc(this.firestore, 'users', uid);
      const userDoc = await getDoc(userDocRef);
      return userDoc.exists() ? (userDoc.data() as UserProfile) : null;
    } catch {
      return null;
    }
  }

  async updateUserProfile(uid: string, updates: Partial<UserProfile>): Promise<boolean> {
    try {
      const userDocRef = doc(this.firestore, 'users', uid);
      await setDoc(
        userDocRef,
        {
          ...updates,
          updatedAt: new Date(),
        },
        { merge: true }
      );
      return true;
    } catch {
      return false;
    }
  }

  private getErrorMessage(error: any): string {
    switch (error?.code) {
      case 'auth/invalid-email':
        return 'Please enter a valid email address.';
      case 'auth/user-disabled':
        return 'This account has been disabled.';
      case 'auth/user-not-found':
      case 'auth/wrong-password':
      case 'auth/invalid-credential':
        return 'Invalid email or password.';
      case 'auth/too-many-requests':
        return 'Too many failed attempts. Please wait a moment and try again.';
      case 'auth/network-request-failed':
        return 'Network error. Please check your internet connection.';
      default:
        return 'Authentication failed. Please check your credentials and try again.';
    }
  }
}
