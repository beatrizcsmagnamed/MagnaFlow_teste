export const isAuthenticated = () => {
  if (typeof window === "undefined") return false;
  return localStorage.getItem("isLogged") === "true";
};

export const isEmployeeAuthenticated = () => {
  if (typeof window === "undefined") return false;
  return localStorage.getItem("isEmployeeLogged") === "true";
};

export const loginEmployee = () => {
  if (typeof window === "undefined") return;
  localStorage.setItem("isEmployeeLogged", "true");
};

export const logoutEmployee = () => {
  if (typeof window === "undefined") return;
  localStorage.removeItem("isEmployeeLogged");
};

export const logout = () => {
  if (typeof window === "undefined") return;
  localStorage.removeItem("isLogged");
};
