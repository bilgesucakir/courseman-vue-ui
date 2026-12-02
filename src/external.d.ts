// Minimal declarations for the globals added by the Google and Apple scripts.
// We load those scripts at runtime; there is no npm types package on purpose.

interface GoogleCredentialResponse {
  /** The Google ID token (a JWT). Send it to the API, never log it. */
  credential: string
  select_by?: string
}

interface GoogleButtonConfig {
  type?: 'standard' | 'icon'
  theme?: 'outline' | 'filled_blue' | 'filled_black'
  size?: 'large' | 'medium' | 'small'
  text?: 'signin_with' | 'signup_with' | 'continue_with' | 'signin'
  shape?: 'rectangular' | 'pill' | 'circle' | 'square'
  width?: number
  locale?: string
}

interface GoogleIdConfig {
  client_id: string
  callback: (response: GoogleCredentialResponse) => void
  auto_select?: boolean
  cancel_on_tap_outside?: boolean
}

interface Window {
  google?: {
    accounts: {
      id: {
        initialize(config: GoogleIdConfig): void
        renderButton(parent: HTMLElement, options: GoogleButtonConfig): void
        disableAutoSelect(): void
      }
    }
  }
  AppleID?: {
    auth: {
      init(config: {
        clientId: string
        scope?: string
        redirectURI: string
        state?: string
        nonce?: string
        usePopup?: boolean
      }): void
      signIn(): Promise<AppleSignInResponse>
    }
  }
}

interface AppleSignInResponse {
  authorization: { code: string; id_token: string; state?: string }
  /** Only present the first time a person authorises the app. */
  user?: { name?: { firstName?: string; lastName?: string }; email?: string }
}
