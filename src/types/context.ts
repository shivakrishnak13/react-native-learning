export type AuthContextType = {
  user: string;
  login: (name: string) => void;
  logout: () => void;
};
