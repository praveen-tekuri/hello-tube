import { useSelector } from "react-redux"
import { Link } from "react-router-dom";

const Sidebar = () => {
  const isMenuOpen = useSelector((store) => store.app.isMenuOpen);
  
  if(!isMenuOpen) return null;

  return (
    <aside className="sidebar">
        <ul>
            <li><Link to="/">Home</Link></li>
            <li>Videos</li>
            <li>Shorts</li>
            <li>Live</li>
        </ul>
        <h3>Subscriptions</h3>
        <ul>
            <li>Music</li>
            <li>Sports</li>
            <li>Gaming</li>
            <li>News</li>
        </ul>
        <h3>Watch later</h3>
        <ul>
            <li>Music</li>
            <li>Sports</li>
            <li>Gaming</li>
            <li>News</li>
        </ul>
    </aside>
  )
}

export default Sidebar