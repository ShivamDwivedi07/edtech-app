import { useLocation } from "react-router-dom";

function VideoPlayer() {
  const { state } = useLocation();

  return (
    <div>
      <h2>{state.title}</h2>

      <video width="600" controls>
        <source src={state.video_url} type="video/mp4" />
      </video>
    </div>
  );
}

export default VideoPlayer;
