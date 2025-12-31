import React from "react";
import { BASE_URL } from "../utils/constants";
import { useDispatch } from "react-redux";
import { removeFeed } from "../utils/feedSlice";
import axios from "axios";

const UserCard = ({ user }) => {
   if (!user) return null;
  const {  _id, firstName, lastName, age, gender, skills, photoUrl, about } = user;
  const dispatch = useDispatch();
 

  const handleSendRequest = async (status, userID) => {
    try {
      const res = await axios.post(
        BASE_URL + "/request/send/" + status + "/" + userID,
        {},
        { withCredentials: true }
      );
      dispatch(removeFeed(userID))
    } catch (err) {
      console.log(err.message);
    }
  };

  return (
    <div>
      <div className="card bg-base-300 w-96 shadow-sm">
        <figure>
          <img
            className="h-40"
            src={
              photoUrl ||
              "https://cdn-icons-png.flaticon.com/512/219/219988.png"
            }
            alt="Shoes"
          />
        </figure>
        <div className="card-body">
          <h2 className="card-title">{firstName + " " + lastName}</h2>
          <p>{age && gender && age + " " + gender}</p>
          <p>{about}</p>
          <p>{skills}</p>
          <div className="card-actions justify-center">
            <button className="btn bg-red-500" onClick={()=> handleSendRequest("ignored",_id)}>Ignore</button>
            <button className="btn btn-primary" onClick={()=> handleSendRequest("interested",_id)}>Interested</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UserCard;
