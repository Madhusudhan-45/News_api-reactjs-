import React, { useEffect, useState } from "react";
import NewsItem from "./NewsItem";
import Spinner from "./Spinner";
import PropTypes from "prop-types";
import InfiniteScroll from "react-infinite-scroll-component";

const News = (props) => {
  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [totalResults, setTotalResults] = useState(0);

  // Reusable API URL (PREVENTS undefined)
  const pageSize = props.pagesize || 8;

  // Fetch News Initially or When Category Changes
  const updateNews = async () => {
    setLoading(true);

    const url = `https://newsapi.org/v2/everything?q=${props.category}&apiKey=d0f8ba7e86dc4e78b3a8c07ef05165f8&page=1&pageSize=${pageSize}`;

    let data = await fetch(url);
    let parsedData = await data.json();

    setArticles(parsedData.articles || []);
    setTotalResults(parsedData.totalResults || 0);
    setPage(1); // reset page on category change
    setLoading(false);
  };

  // IMPORTANT FIX: Run updateNews when category changes
  useEffect(() => {
    updateNews();
    window.scrollTo(0, 0); // scroll to top when category changes
  }, [props.category]);

  // Fetch more data when scrolling
  const fetchMoreData = async () => {
    const nextPage = page + 1;

    const url = `https://newsapi.org/v2/top-headlines?country=${props.country}&category=${props.category}&apiKey=d0f8ba7e86dc4e78b3a8c07ef05165f8&page=${page}&pageSize=${pageSize}`;
    let data = await fetch(url);
    let parsedData = await data.json();

    setArticles((prev) => prev.concat(parsedData.articles || []));
    setTotalResults(parsedData.totalResults || 0);
    setPage(nextPage);
  };

  return (
    <>
      <h2 className="text-center my-3">NewsMonkey - Top Headlines</h2>

      {/* SHOW SPINNER ON CATEGORY CHANGE */}
      {loading && <Spinner />}

      {!loading && (
        <InfiniteScroll
          dataLength={articles.length}
          next={fetchMoreData}
          hasMore={articles.length < totalResults}
          loader={<Spinner />}
        >
          <div className="container">
            <div className="row">
              {articles.map((ele) => (
                <div className="col-md-4" key={ele.url}>
                  <NewsItem
                    title={ele.title ? ele.title.slice(0, 33) : ""}
                    description={
                      ele.description ? ele.description.slice(0, 40) : ""
                    }
                    imgUrl={ele.urlToImage}
                    NewsUrl={ele.url}
                    author={ele.author}
                    date={ele.publishedAt}
                    source={ele.source.name}
                  />
                </div>
              ))}
            </div>
          </div>
        </InfiniteScroll>
      )}
    </>
  );
};

News.defaultProps = {
  country: "us",
  pagesize: 8,
  category: "general",
};

News.propTypes = {
  country: PropTypes.string,
  pagesize: PropTypes.number,
  category: PropTypes.string,
};

export default News;
