import axios from "axios";
import React, { useEffect, useState } from "react";

const useService = () => {
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  useEffect(() => {
    setLoading(true);
    axios("../Services.json")
      .then((data) => setServices(data.data))
      .catch((err) => setError(err))
      .finally(() => setLoading(false));
  }, []);
  return { services, loading, error };
};

export default useService;
