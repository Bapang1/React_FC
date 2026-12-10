import React from 'react';
import { Bookmark } from "lucide-react";

const Card = (props) => {

  return (
    <div className="card">

      <div className="top">
        <img
          src={props.job.logo}
          alt={props.job.company}
        />

        <button type="button">
          Save <Bookmark size={12} />
        </button>
      </div>

      <div className="center">

        <h3>
          {props.job.company}
          <span>{props.job.posted}</span>
        </h3>

        <h2>{props.job.position}</h2>

        <div className="tags">
          <h4>{props.job.type}</h4>
          <h4>{props.job.level}</h4>
        </div>

      </div>

      <div className="botton">

        <div>
          <h3>{props.job.salary}</h3>
          <p>{props.job.location}</p>
        </div>

        <div>
          <button>Apply now</button>
        </div>

      </div>

    </div>
  );
};

export default Card;