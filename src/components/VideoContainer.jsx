import { useEffect, useState } from "react";
import { YOUTUBE_VIDEOS_API } from "../utils/constants";
import VideoCard from "./VideoCard";
const API_KEY = import.meta.env.VITE_YOUTUBE_VIDEOS_API_KEY;

const VideoContainer = () => {
  const [videos, setVideos] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchVideos = async () => {
    setLoading(true);
    try {
      const resp = await fetch(YOUTUBE_VIDEOS_API + API_KEY);
      if(!resp.ok) {
        throw new Error(`Failed to fetch videos, ${resp.status}`)
      }
      const json = await resp.json();
      setVideos(json.items);
    } catch (error) {
        console.error(error);
    } finally{
      setLoading(false);
    }
  }

  console.log(videos);

  useEffect(() => {
    fetchVideos();
  },[])
  
  if(loading) return <h1>Loading...</h1>

  return (
    <div className="video-container">
      {videos.map((video) => <VideoCard key={video.id} info={video}/>)}
    </div>
  )
}

export default VideoContainer