
const VideoCard = ({info}) => {
    const {title, channelTitle, thumbnails} = info.snippet;
    const {viewCount, likeCount} = info.statistics;
  return (
    <div className="video">
        <div className="video__media">
            <img src={thumbnails?.high?.url} alt={title} />
        </div>
        <div className="video__details">
            <h4 className="title">{title}</h4>
            <div>
                 <span>{channelTitle}</span>
                 <span>Views: {viewCount}</span>
                 <span>Likes: {likeCount}</span>
            </div>
        </div>
    </div>
  )
}

export default VideoCard