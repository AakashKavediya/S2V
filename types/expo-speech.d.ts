declare module 'expo-speech' {
  export interface SpeakOptions {
    language?: string;
    pitch?: number;
    rate?: number;
    onStart?: () => void;
    onDone?: () => void;
    onStopped?: () => void;
    onError?: (error: unknown) => void;
  }

  export function speak(text: string, options?: SpeakOptions): void;
  export function stop(): void;
  export function isSpeakingAsync(): Promise<boolean>;
}



