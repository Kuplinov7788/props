import React from "react";

const Card = (props) => {
  return (
    <>
      <div className="">
        <h1>{props.firstmae}</h1>
        <h1>{props.lastname}</h1>
        <h1>{props.age}</h1>
        <img src={props.img} alt="" />
        <h1>{props.emial}</h1>
        <h1>{props.phone}</h1>
      </div>
    </>
  );
};

export default Card;
