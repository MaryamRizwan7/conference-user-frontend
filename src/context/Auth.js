import { useState, useEffect, useContext, createContext } from "react";
import axios from "axios";

const AuthContext = createContext();

const AuthProvider = ({ children }) => {
  const [auth, setAuth] = useState({
    user: null,
    token: "",
    roles: [],
  });
  const [rolesLoaded, setRolesLoaded] = useState(false);

  axios.defaults.headers.common["Authorization"] = auth?.token;

  const fetchRoles = async (userId, silent = false) => {
    try {
      if (!silent) setRolesLoaded(false);
      const res = await axios.get(`/api/auth/user-roles/${userId}`);
      if (res.status === 200) {
        setAuth((prev) => {
          const updatedAuth = {
            ...prev,
            roles: res.data.roles,
          };
          localStorage.setItem("auth", JSON.stringify(updatedAuth));
          return updatedAuth;
        });
      }
    } catch (error) {
      console.error("Error fetching user roles:", error);
    } finally {
      setRolesLoaded(true);
    }
  };

  useEffect(() => {
    const data = localStorage.getItem("auth");
    if (data) {
      const parseData = JSON.parse(data);
      const cachedRoles = parseData.roles || [];
      const hasCachedRoles = cachedRoles.length > 0;

      setAuth({
        user: parseData.user,
        token: parseData.token,
        roles: cachedRoles,
      });

      if (hasCachedRoles) {
        setRolesLoaded(true);
      }

      if (parseData?.user?._id) {
        fetchRoles(parseData.user._id, hasCachedRoles);
      } else {
        setRolesLoaded(true);
      }
    } else {
      setRolesLoaded(true);
    }
    //eslint-disable-next-line
  }, []);

  return (
    <AuthContext.Provider value={[auth, setAuth, rolesLoaded, fetchRoles]}>
      {children}
    </AuthContext.Provider>
  );
};

const useAuth = () => useContext(AuthContext);

export { useAuth, AuthProvider };
