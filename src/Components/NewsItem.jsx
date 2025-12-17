import React from "react";
import "./NewsItem.css";

const NewsItem = (props) => {
  let { title, description, imgUrl, NewsUrl, author, date, source } = props;

  return (
    <div className="news-card">
      <span className="source-badge">{source}</span>

      <img
        src={imgUrl ? imgUrl : "https://placehold.co/300?text=No+Image"}
        className="news-image"
        alt="news"
      />

      <div className="news-body">
        <h5 className="news-title">{title ? title.slice(0, 40) : ""}...</h5>

        <p className="news-description">
          {description ? description.slice(0, 80) : ""}...
        </p>

        <p className="news-footer">
          <small>
            By <strong>{author ? author : "Unknown"}</strong> on{" "}
            {new Date(date).toGMTString()}
          </small>
        </p>

        <a href={NewsUrl} target="_blank" className="btn btn-dark btn-sm">
          Read More
        </a>
      </div>
    </div>
  );
};

export default NewsItem;
