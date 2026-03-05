import React, { useEffect } from "react";
import { useDispatch } from "react-redux";
import { fetchArticles } from "./store/articleSlice";
import NewsList from "./components/NewsList/NewsList";
import NewsSearch from "./components/NewsSearch/NewsSearch";

function App() {
  return (
    <>
      <NewsSearch />
      <NewsList />
    </>
  );
}

export default App;
