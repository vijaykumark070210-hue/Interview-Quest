import {
  type PlayerAccount,
  getCurrentAccount,
  loginAccount,
  logoutAccount,
  registerStudent,
  subscribeAccountStore,
  touchCurrentAccountActivity,
} from "@/lib/accountStore";
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";

interface AuthContextValue {
  account: PlayerAccount | null;
  login: (characterName: string, password: string) => Promise<PlayerAccount>;
  register: (input: {
    name: string;
    characterName: string;
    password: string;
  }) => Promise<PlayerAccount>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [account, setAccount] = useState<PlayerAccount | null>(() =>
    getCurrentAccount(),
  );

  useEffect(() => {
    setAccount(touchCurrentAccountActivity() ?? getCurrentAccount());
    return subscribeAccountStore(() => setAccount(getCurrentAccount()));
  }, []);

  const login = useCallback(async (characterName: string, password: string) => {
    const result = await loginAccount(characterName, password);
    setAccount(result);
    return result;
  }, []);

  const register = useCallback(
    async (input: {
      name: string;
      characterName: string;
      password: string;
    }) => {
      const result = await registerStudent(input);
      setAccount(result);
      return result;
    },
    [],
  );

  const logout = useCallback(() => {
    logoutAccount();
    setAccount(null);
  }, []);

  const value = useMemo(
    () => ({ account, login, register, logout }),
    [account, login, register, logout],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const value = useContext(AuthContext);
  if (!value) throw new Error("useAuth must be used inside AuthProvider");
  return value;
}
