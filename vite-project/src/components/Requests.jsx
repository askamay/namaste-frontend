import axios from "axios";
import React, { useEffect } from "react";
import { BASE_URL } from "../utils/constants";
import { useDispatch, useSelector } from "react-redux";
import { addRequests, remveRequest } from "../utils/requestsSlice";

const Requests = () => {
  const requests = useSelector((store) => store.requests);
  const dispatch = useDispatch();

  const handleRequest = async (status, _id) => {
    try {
      const res = await axios.post(
        BASE_URL + "/request/review/" + status + "/" + _id,
        {},
        { withCredentials: true }
      );
    } catch (err) {
      console.log(err.message);
    }
  };

  const fetchRequests = async () => {
    try {
      const res = await axios.get(BASE_URL + "/user/requests/received", {
        withCredentials: true,
      });
      dispatch(addRequests(res.data.data));
      dispatch(remveRequest(_id));
    } catch (err) {
      console.log(err.message);
    }
  };

  useEffect(() => {
    fetchRequests();
  }, []);

  if (!requests) return;

  if (requests.length === 0) {
    return (
      <h1 className="text-center text-2xl font-semibold mt-10 text-gray-500">
        No Requests found
      </h1>
    );
  }

  return (
    <>
      <div className="my-12 text-center">
        <h1 className="font-extrabold text-4xl tracking-tight">
          Connection Requests
        </h1>
        <p className="text-gray-500 mt-2">
          People who want to connect with you
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10 px-6">
        {requests.map((request) => {
          const { _id, firstName, lastName, about, age, gender, photoUrl } =
            request.fromUserId;

          return (
            <div
              key={_id}
              className="bg-base-300 rounded-2xl shadow-lg overflow-hidden
                         hover:shadow-2xl hover:-translate-y-1
                         transition-all duration-300"
            >
              <div className="relative">
                <img
                  className="h-56 w-full object-cover"
                  src={photoUrl}
                  alt="user photo"
                />
                <div className="absolute inset-0 bg-black/10"></div>
              </div>

              <div className="p-6 space-y-3">
                <h1 className="text-2xl font-bold">
                  {firstName} {lastName}
                </h1>

                <p className="text-gray-600 text-sm leading-relaxed line-clamp-3">
                  {about}
                </p>

                {age && gender && (
                  <div className="inline-block px-3 py-1 text-xs rounded-full bg-base-200 font-medium">
                    {gender} · {age} yrs
                  </div>
                )}
              </div>

              <div className="flex justify-between gap-4 px-6 pb-6">
                <button
                onClick={()=> handleRequest("rejected", request._id || _id)} 
                className="btn btn-outline btn-error w-1/2">
                  Reject
                </button>
                <button
                onClick={()=> handleRequest("accepted", request._id || _id)} 
                className="btn btn-success w-1/2">Accept</button>
              </div>
            </div>
          );
        })}
      </div>
    </>
  );
};

export default Requests;
