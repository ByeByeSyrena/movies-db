import React, { useRef, useState } from "react";
import Card from "@mui/material/Card";
import CardMedia from "@mui/material/CardMedia";
import CardActions from "@mui/material/CardActions";
import IconButton from "@mui/material/IconButton";
import PlayArrowIcon from "@mui/icons-material/PlayArrow";
import PauseIcon from "@mui/icons-material/Pause";
import Box from "@mui/material/Box";

const CountdownVideo: React.FC = () => {
  const [isPlaying, setIsPlaying] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  function togglePlaying() {
    const nextPlaying = !isPlaying;

    if (nextPlaying) {
      videoRef.current?.play();
    } else {
      videoRef.current?.pause();
    }
  }

  return (
    <Box sx={{ display: "flex", justifyContent: "center", width: "100%" }}>
      <Card sx={{ maxWidth: 500, width: "100%" }}>
        <CardMedia sx={{ display: "flex", justifyContent: "center" }}>
          <video
            ref={videoRef}
            src="https://www.pexels.com/download/video/3843433"
            height="500"
            style={{ maxWidth: "100%", height: "auto" }} // This makes the video responsive
            controls // Optional: add controls attribute if you want default video controls
            onPlay={() => {
              setIsPlaying(true);
            }}
            onPause={() => {
              setIsPlaying(false);
            }}
          />
        </CardMedia>
        <CardActions sx={{ justifyContent: "center" }}>
          <IconButton onClick={togglePlaying}>
            {isPlaying ? (
              <PauseIcon sx={{ height: 38, width: 38 }} />
            ) : (
              <PlayArrowIcon sx={{ height: 38, width: 38 }} />
            )}
          </IconButton>
        </CardActions>
      </Card>
    </Box>
  );
};

export default CountdownVideo;
