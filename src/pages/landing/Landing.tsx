import { Link } from "react-router";
import "./Landing.css";
import windgodgirl from "./assets/windgodgirl.mp4"
import avatar from "./assets/avatar.png"

function Landing() {
  return (
    <main className="h-full overflow-hidden">
      <video
        src={windgodgirl}
        muted
        autoPlay
        loop
        id="windgodgirl"
        className="w-screen h-screen fixed top-0 left-0 pointer-events-none -z-1 object-cover scale-105 blur-xs select-none brightness-85 saturate-120"
      />
      <div className="h-8" />
      <section className="flex justify-center items-center h-full px-1 md:px-8 py-0">
        <div className="md:grid md:grid-cols-2 w-210">
          <div className="mix-blend-overlay brightness-120 text-shadow-[0_0_10px_rgb(0_0_0),0_0_5px_rgb(0_0_0)] p-2">
            <h1>zuccanium</h1>
            <p>hi! welcome to my personal website!</p>
            <br/>
            <p>i'm a high school senior from Portland, Oregon who likes programming, STEM, art, video games, and all possible intersections of those.</p>
            <br/>
            <p>i do <Link to="/portfolio">stuff</Link> related to them sometimes (like <Link to="/portfolio/#wind-god-girl">the thing in the background</Link> :{">"}).</p>
          </div>
          <div className="p-2 flex justify-center items-center">
            <img
              src={avatar}
              className="opacity-80 drop-shadow-[0_0_10px_rgb(0_0_0/0.4)] animate-jiggle w-45 h-45 md:w-auto md:h-auto"
            />
          </div>
        </div>
      </section>
    </main>
  );
}

export default Landing;