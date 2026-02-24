type User = {
  name: string;
}

export {};

declare global {
  interface Window {
    google: Google;
  }
}

interface Google {
  account: {
    prompt: () => void;
  };
}
