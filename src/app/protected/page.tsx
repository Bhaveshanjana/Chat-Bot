"use client";
import axios from "axios";
import { useEffect, useState } from "react";

export type apiresponse = {
  message: string;
  user: {
    email: string;
  };
};
export default function ProtectedPage() {
  const [data, setData] = useState<apiresponse | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchdata = async () => {
      try {
        const res = await axios.get("/api/protected");
        setData(res.data);
      } catch (error) {
        setError("error");
      }
    };
    fetchdata();
  }, []);

  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-100 dark:bg-gray-900">
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-8 w-full max-w-md text-center">
        <h2 className="text-2xl font-bold mb-6 text-gray-900 dark:text-white">
          Protected Page
        </h2>
        {data && (
          <div className="text-green-600 dark:text-green-400">
            {data?.message}
            <h2 className="text-green-600 dark:text-green-400">
              {data.user?.email}
            </h2>
          </div>
        )}
        {error && <div className="text-red-600 dark:text-red-400">{error}</div>}
      </div>
    </div>
  );
}
