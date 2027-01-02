import nature from "./assets/nature.jpg";
import music from "./assets/lnplusmusic-suspense-tension-suspenseful-tense-323181.mp3";
import video from "./assets/video.mp4";

const App = () => {
  return (
    <div>
      <h3>Image 1</h3>
      <img height="200px" src={nature} alt="Nature" />

      <h3>Image 2</h3>
      <img height="200px" src="/nature2.jpg" alt="nature2" />

      <h3>Audio</h3>
      <audio controls src={music} />
      <h3>Video</h3>
      <video controls src={video} height="100px" />

      <h3>Youtube Video</h3>
      <iframe
        width="260"
        height="115"
        src="https://www.youtube.com/embed/8hMrHV3oLu4?si=3oA1wXXiZ92kurrQ"
        title="YouTube video player"
        frameBorder="0"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
        referrerpolicy="strict-origin-when-cross-origin"
        allowFullScreen
      ></iframe>
    </div>
  );
};

export default App;
