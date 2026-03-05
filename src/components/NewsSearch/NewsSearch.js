import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { fetchArticles } from "../../store/articleSlice";
import "./NewsSearch.css";

const NewsSearch = () => {
  const dispatch = useDispatch();

  const [query, setQuery] = useState("tesla");
  const [fromDate, setFromDate] = useState("2026-02-05");

  const submitHandler = (e) => {
    e.preventDefault();

    dispatch(
      fetchArticles({
        query,
        fromDate,
      }),
    );
  };

  return (
    <div className="search-container">
      <form onSubmit={submitHandler} className="search-form">
        <div className="input-group">
          <label>🔍 검색어</label>
          <input
            type="text"
            placeholder="예: tesla, apple, AI..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </div>

        <div className="input-group">
          <label>📅 시작 날짜</label>
          <input
            type="date"
            value={fromDate}
            onChange={(e) => setFromDate(e.target.value)}
          />
        </div>

        <button type="submit" className="search-button">
          검색하기
        </button>
      </form>
    </div>
  );
};

export default NewsSearch;
