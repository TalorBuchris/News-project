/* eslint-disable no-unused-vars -- delete this line when you start writing the code */
// Step 8: App - chooses which screen to show (Single Page Application, no router).
import { useContext, useState } from "react";
import styles from "./App.module.css";
import NewsStory from "./components/NewsStory/NewsStory";
import { NEWS_URL } from "./config";
import { NewsContext } from "./context/NewsContext";
import NewsList from "./components/NewsList/NewsList";
import Navbar from "./components/Navbar/Navbar";
import CreateStory from "./components/CreateStory/CreateStory";
import StoryDetails from "./components/StoryDetails/StoryDetails";

export default function App() {
  const [screen, setScreen] = useState("home");
  const [selectedStory, setSelectedStory] = useState(null);
  // TODO: useState for the current screen ("home" / "details" / "create")
  // TODO: useState for the selected story
  // TODO: always show <Navbar onNavigate={...} />
  // TODO: conditional rendering:
  //   "home"    -> <NewsList onSelectStory={...} />   (clicking a card: save the story + go to "details")
  //   "details" -> <StoryDetails story={selectedStory} />
  //   "create"  -> <CreateStory />
  function handleSelectStory(story) {
    setSelectedStory(story);
    setScreen("details");
  }

  return (
    <div className={styles}>
      <Navbar onNavigate={setScreen} />
      {screen === "home" && <NewsList onSelectStory={handleSelectStory} />}
      {screen === "details" && <StoryDetails story={selectedStory} />}
      {screen === "create" && <CreateStory />}
    </div>
  );
}
