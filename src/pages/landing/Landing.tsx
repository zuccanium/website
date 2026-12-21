import { Link } from "react-router";
import windgodgirl from "../../assets/windgodgirl.mp4"

function Landing() {
  return (
    <main className="h-full overflow-hidden">
      <video
        src={windgodgirl}
        muted
        autoPlay
        loop
        className="w-screen h-screen fixed top-0 left-0 pointer-events-none -z-1 object-cover scale-105 blur-xs select-none"
      />
      <section className="flex justify-center items-center h-full">
        <div className="grid grid-cols-2 gap-4 w-210">
          <div className="mix-blend-overlay brightness-120 text-shadow-[0_0_10px_rgb(0_0_0),0_0_5px_rgb(0_0_0)] p-2">
            <h1>zuccanium</h1>
            <p>hi! welcome to my personal website!</p>
            <br/>
            <p>i'm a high school senior from Portland, Oregon who likes programming, STEM, art, video games, and all possible intersections of those.</p>
            <br/>
            <p>i do <Link to="/portfolio" className="inline">stuff</Link> related to them sometimes (like <Link to="/portfolio/windgodgirl" className="inline">the thing in the background :{">"}</Link>).</p>
          </div>
          <div className="backdrop-blur-xs">
            <img
              src="https://avatars.githubusercontent.com/u/62302900?v=4"
              className="w-100 h-100 opacity-80 drop-shadow-[0_0_10px_rgb(0_0_0/0.4)]"
            />
          </div>
        </div>
      </section>
    </main>
  );
}

export default Landing;