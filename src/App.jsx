import { useState } from "react";
import styles from "./App.module.css";
import NewsList from "./components/NewsList/NewsList";
import Navbar from "./components/Navbar/Navbar";
import CreateStory from "./components/CreateStory/CreateStory";
import StoryDetails from "./components/StoryDetails/StoryDetails";

export default function App() {
  const [screen, setScreen] = useState("home");
  const [selectedStory, setSelectedStory] = useState(null);
  function handleSelectStory(story) {
    setSelectedStory(story);
    setScreen("details");
  }

  return (
    <div className={styles}>
      <Navbar onNavigate={setScreen} />
      {screen === "home" && <NewsList onSelectStory={handleSelectStory} />}
      {screen === "details" && <StoryDetails story={selectedStory} onNavigate={setScreen} />}
      {screen === "create" && <CreateStory />}
    </div>
  );
}
