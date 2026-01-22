import { Injectable } from '@angular/core';
import { MsalService } from '@azure/msal-angular';
import {
  AccountInfo,
  AuthenticationResult,
  InteractionRequiredAuthError,
} from '@azure/msal-browser';
import { firstValueFrom } from 'rxjs';
import { environment } from '../../environments/environment';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private initPromise: Promise<void> | null = null;

  constructor(private readonly msal: MsalService) {}

  async loginPopup(): Promise<void> {
    await this.ensureInitialized();
    const scopes = this.getLoginScopes();
    const result = await firstValueFrom(
      this.msal.loginPopup({ scopes })
    );
    this.setAccountFromResult(result);
  }

  async loginRedirect(): Promise<void> {
    await this.ensureInitialized();
    const scopes = this.getLoginScopes();
    this.msal.loginRedirect({ scopes });
  }

  logout(): void {
    this.msal.logoutRedirect();
  }

  isLoggedIn(): boolean {
    return this.msal.instance.getAllAccounts().length > 0;
  }

  getUserName(): string {
    const account =
      this.msal.instance.getActiveAccount() ??
      this.msal.instance.getAllAccounts()[0];
    return account?.username ?? '';
  }

  async init(): Promise<void> {
    await this.msal.instance.initialize();
    await this.initializeRedirectHandling();
    this.ensureActiveAccount();
  }

  async getAccessToken(): Promise<string | null> {
    await this.ensureInitialized();
    const account = this.ensureActiveAccount();
    if (!account) {
      return null;
    }
    const scopes = this.getApiScopes();
    if (!scopes.length) {
      return null;
    }
    try {
      const result = await firstValueFrom(
        this.msal.acquireTokenSilent({
          account,
          scopes,
        })
      );
      return result.accessToken;
    } catch (error) {
      if (error instanceof InteractionRequiredAuthError) {
        const result = await firstValueFrom(
          this.msal.acquireTokenPopup({ scopes })
        );
        this.setAccountFromResult(result);
        return result.accessToken;
      }
      return null;
    }
  }

  private getLoginScopes(): string[] {
    // Default B2C login scopes when no API scope is configured.
    if (!environment.api.scope) {
      return ['openid', 'profile', 'offline_access'];
    }
    return [environment.api.scope];
  }

  private ensureInitialized(): Promise<void> {
    if (!this.initPromise) {
      this.initPromise = this.init();
    }
    return this.initPromise;
  }

  private getApiScopes(): string[] {
    if (!environment.api.scope) {
      return [];
    }
    return [environment.api.scope];
  }

  private async initializeRedirectHandling(): Promise<void> {
    const result = await this.msal.instance.handleRedirectPromise();
    if (result && result.account) {
      this.msal.instance.setActiveAccount(result.account);
    }
    this.ensureActiveAccount();
  }

  private ensureActiveAccount(): AccountInfo | null {
    const activeAccount = this.msal.instance.getActiveAccount();
    if (activeAccount) {
      return activeAccount;
    }
    const accounts = this.msal.instance.getAllAccounts();
    if (accounts.length > 0) {
      this.msal.instance.setActiveAccount(accounts[0]);
      return accounts[0];
    }
    return null;
  }

  private setAccountFromResult(result: AuthenticationResult): void {
    if (result.account) {
      this.msal.instance.setActiveAccount(result.account);
    }
  }
}
