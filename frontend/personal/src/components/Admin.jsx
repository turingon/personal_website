import { useNavigate } from "react-router-dom";
import { useEffect } from "react";
import axios from "axios";
import AddCertificate from "./AddCertificate";

function Admin() {
  const navigate = useNavigate();

  const refreshAccessToken = async () => {
    try {
      const res = await axios.post("https://api.turingon.tech/auth/refresh");
      localStorage.setItem("accessToken", res.data.accessToken);
      return res.data.accessToken;
    } catch (err) {
      localStorage.removeItem("accessToken");
      navigate("/login");
      return null;
    }
  };

  useEffect(() => {
    const fetchDashboard = async () => {
      let token = localStorage.getItem("accessToken");
      if (!token) {
        navigate("/login");
        return;
      }

      try {
        const res = await axios.get("https://api.turingon.tech/dashboard", {
          headers: { Authorization: `Bearer ${token}` },
        });
      } catch (err) {
        console.log(err);
        if (err.response?.status === 401) {
          token = await refreshAccessToken();
          console.log(token);
          console.log("test");
          if (token) {
            try {
              const res = await axios.get(
                "https://api.turingon.tech//admin/dashboard",
                {
                  headers: { Authorization: `Bearer ${token}` },
                },
              );
              setMessage(res.data.message);
            } catch (retryErr) {
              console.log("3");
              navigate("/login");
            }
          }
        } else {
          console.log("4");
          navigate("/login");
        }
      }
    };
    fetchDashboard();
  }, [navigate]);

  return (
    <div>
      <AddCertificate />
    </div>
  );
}

export default Admin;
