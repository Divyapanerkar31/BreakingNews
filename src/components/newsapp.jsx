import React, { useEffect, useState } from 'react';
import Card from './card';
import "../css/newsapp.css";
import LeftPanel from './leftpanel';

const Newsapp = () => {
  const [search, setSearch] = useState("Sports");
  const [newsData, setNewsData] = useState(null);
  const [loading, setLoading] = useState(false);
  const NEWS_API_KEY = "5c0179d25ee0439e9f50155665883261";

  const fetchData = async (query) => {
    setLoading(true);
    try {
      const response = await fetch(`https://newsapi.org/v2/everything?q=${query}&apiKey=${NEWS_API_KEY}`);
      const jsonData = await response.json();

      if (jsonData.articles && jsonData.articles.length > 0) {
        const articles = jsonData.articles.slice(0, 10);
        setNewsData(articles);
      } else {
        setNewsData([]);
      }
    } catch (error) {
      console.error("Error fetching data:", error);
      setNewsData([]);
    }
    setLoading(false);
  };

  const getData = () => {
    fetchData(search);
  };

  useEffect(() => {
    getData();
  }, []);

  const handleInput = (e) => {
    setSearch(e.target.value);
  };

  const userInput = async (event) => {
    const category = event.target.value;
    setSearch(category);
    await fetchData(category);
  };

  return (
    <div className="main">
      <div className="topHeader">
        <h1 className="breaking">
          <marquee behaviour="alternate" direction="left" scrollamount="12" loop="infinite">
            🔥 Breaking News &nbsp; &nbsp; | &nbsp; &nbsp; Latest Headlines &nbsp; &nbsp; | &nbsp; &nbsp; Stay Updated 🔥
          </marquee>
        </h1>

        <nav>
          <div>
            <h1 className="logo">News Map</h1>
          </div>
          <div className='searchBar'>
            <input type='text' placeholder='Search News...' value={search} onChange={handleInput} />
            <button onClick={getData}>Search</button>
          </div>
        </nav>
      </div>

      <p className='head'>From Local to Global – Instantly</p>

      <div className='categoryBtn'>
        <button onClick={userInput} value="sports">⚽ Sports</button>
        <button onClick={userInput} value="politics">🗳 Politics</button>
        <button onClick={userInput} value="entertainment">🎬 Entertainment</button>
        <button onClick={userInput} value="health">💊 Health</button>
        <button onClick={userInput} value="fitness">🏋️ Fitness</button>
      </div>

      <div className="mainContent">
        <div className="leftPanel">
          <LeftPanel />
        </div>

        <div className="rightPanel fadeIn">
          {loading && <p>Loading...</p>}
          {!loading && newsData && newsData.length > 0 && <Card data={newsData} />}
          {!loading && newsData && newsData.length === 0 && (
            <p style={{ color: 'red' }}>❌ No News Found</p>
          )}
        </div>
      </div>
    </div>
  );
};

export default Newsapp;
