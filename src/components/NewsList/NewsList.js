import React from "react";
import NewsItem from "../NewsItem/NewsItem";
import { useSelector } from "react-redux";

const NewsList = () => {
  const { articles, loading, error } = useSelector((state) => state.article);

  if (loading) return <p>로딩중...</p>;
  if (error) return <p>에러 발생: {error}</p>;
  return (
    <div>
      {articles.map((news) => (
        <NewsItem {...news} />
      ))}
    </div>
  );
};

export default NewsList;
