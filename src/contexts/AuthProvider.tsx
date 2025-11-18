import React, { ReactNode, useEffect, useState } from "react";

const AuthContext = React.createContext<{
  isAuthenticated: boolean;
  progress: boolean;
} | null>(null);

type Props = {
  children: ReactNode;
};
export default function AuthProvider(props: Props) {
  //Q3: use another alternative approach for progress value??
  const [progress, setProgress] = useState(false);
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  useEffect(
    () => {
      setProgress(true);
      // Q1: how many time this will be called?
      _mockLogin()
        .then((authenticated) => {
          setIsAuthenticated(authenticated);
        })
        .finally(() => {
          setProgress(false);
        });
    },
    [
      // Q2: what happens of adding `isAuthenticated here`
    ],
  );

  const _mockLogin = async (): Promise<boolean> => {
    return await new Promise((resolve) => {
      setTimeout(() => {
        resolve(true);
      }, 4000);
    });
  };

  return (
    <AuthContext.Provider
      value={{
        isAuthenticated,
        progress,
      }}
    >
      {props.children}
    </AuthContext.Provider>
  );
}
