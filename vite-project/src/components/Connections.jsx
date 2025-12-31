import axios from "axios";
import React, { useEffect } from "react";
import { BASE_URL } from "../utils/constants";
import { useDispatch, useSelector } from "react-redux";
import { addConnections } from "../utils/connectionSlice";

const Connections = () => {
  const connections = useSelector((store) => store.connections);
  const dispatch = useDispatch();

  const fetchConnections = async () => {
    try {
      const res = await axios.get(BASE_URL + "/user/connections", {
        withCredentials: true,
      });
    //   console.log(res.data.data);
      dispatch(addConnections(res.data.data));
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchConnections();
  }, []);

  if (!connections) return;

  if (connections.length === 0) {
    return (
      <h1 className="text-center text-2xl font-semibold mt-10 text-gray-500">
        No connections found
      </h1>
    );
  }

  return (
    <>
      <div className="my-10 text-center">
        <h1 className="font-bold text-4xl tracking-wide">Connections</h1>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 px-6">
        {connections.map((connection) => {
          const {
            _id,
            firstName,
            lastName,
            about,
            age,
            gender,
            photoUrl,
          } = connection;

          return (
            <div
              key={_id}
              className="bg-base-300 rounded-xl shadow-xl overflow-hidden"
            >
              <img
                className="h-56 w-full object-cover"
                src={photoUrl}
                alt="user photo"
              />

              <div className="p-5 space-y-2">
                <h1 className="text-2xl font-bold">
                  {firstName} {lastName}
                </h1>

                <p className="text-gray-600 text-sm line-clamp-3">
                  {about}
                </p>

                {age && gender && (
                  <h3 className="text-sm font-medium text-gray-700">
                    {gender} · {age} years
                  </h3>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </>
  );
};


export default Connections;
