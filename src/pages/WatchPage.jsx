import { useEffect } from "react";
import { useDispatch } from "react-redux";
import { useSearchParams } from "react-router-dom"
import { closeMenu } from "../store/appSlice";
import Suggestions from "../components/Suggestions";
import CommentsContainer from "../components/CommentsContainer";
import LiveChat from "../components/LiveChat";

const WatchPage = () => {
  const [searchParams] = useSearchParams();
  const dispatch = useDispatch();
  
  useEffect(() => {
        dispatch(closeMenu());
  },[])
  return (
    <div className="watch-page">
            <div className="watch-page__video-section">
                <div className="video-frame">
                    <iframe 
                        src={`https://www.youtube.com/embed/${searchParams.get("v")}`}
                        title="YouTube video player" 
                        frameBorder="0" 
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" 
                        referrerPolicy="strict-origin-when-cross-origin" 
                        allowFullScreen>
                    </iframe>
                </div>
                <div className="watch-page__comments">
                    <CommentsContainer/>
                </div>
            </div>
            <aside className="watch-page__suggestions">
                <LiveChat/>
                <Suggestions/>
            </aside>
      </div>
  )
}

export default WatchPage