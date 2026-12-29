import { Link, useLocation } from "react-router";
import Project from "./components/Project";
import Category from "./components/Category";
import lsp from "./assets/zuhdemo/lsp.png";
import output from "./assets/zuhdemo/output.png";
import { useEffect } from "react";
import threadspinnerrotated from "./assets/threadspinnerrotated.png";
import dentist from "./assets/shaders/dentist-small.mp4";
import threadspinner from "./assets/shaders/threadspinner-small.mp4";
import raytracer from "./assets/shaders/raytracer-small.png";
import glowtracer from "./assets/shaders/glowtracer-small.mp4";
import fft from "./assets/fft.png";
import tsparser from "./assets/tsparser.png";
import hdim from "./assets/hdim.png";
import gooberhelperdemo from "./assets/gooberhelperdemo-small.mp4";
import AutoPlayVideo from "./components/AutoPlayVideo";

function Portfolio() {
  const location = useLocation();

  useEffect(() => {
    const hash = location.hash;

    if (!hash)
      return;

    const sectionId = hash.slice(1);
    const sectionElement = document.getElementById(sectionId);

    if (!sectionElement)
      return;

    sectionElement.scrollIntoView({ block: "start" });
  }, [location]);

  return (
    <main className="w-full h-screen overflow-y-auto overflow-x-hidden">
      <div className="flex justify-center bg-fixed bg-cover scroll-parallax [--scroll-parallax-offset:400px]" style={{ backgroundImage: `url("${threadspinnerrotated}")` }}>
        <div className="bg-black/50 backdrop-blur-lg md:w-250 px-5 py-2 shadow-2xl translate-z-0">
          <div className="h-8" />
          <section>
            <h1>portfolio :{">"}</h1>
            <p>here you can find all of my projects that i feel proud enough to present. some items will have interactive demos, so feel free to click links!</p>
          </section>
          <Category name="programming">
            <Project
              name="GooberHelper"
              id="gooberhelper"
              visual={
                <div>
                  <AutoPlayVideo src={gooberhelperdemo}/>
                  <sub>
                    ^ Celeste gameplay to demostrate GooberHelper features. this movement is <b>very much not possible</b> in regular Celeste.
                  </sub>
                </div>
              }
              description={
                <div>
                  <Link to="https://github.com/zuccanium/GooberHelper">GooberHelper</Link> is a mod for <Link to="https://store.steampowered.com/app/504230/Celeste/">Celeste</Link> that adds wacky physics and visual modifications to the game.
                  <br />
                  <br />
                  i started it in 2023 when i wanted to push the limits of what's possible in Celeste's physics engine, and since then i've been developing and maintaining it as more Celeste players and mappers use it.
                  as of writing this, it has 33k downloads on its <Link to="https://gamebanana.com/mods/513512">GameBanana page</Link>
                </div>
              }
            />
            <Project
              name="Zuh"
              id="zuh"
              flipped
              visual={
                <div className="grid grid-cols-3 gap-2">
                  <div className="col-span-2">
                    <img src={lsp} />
                    <sub>
                      ^ example of Zuh code and demo of Visual Studio Code extension.
                    </sub>
                  </div>
                  <div>
                    <img src={output} />
                    <sub>
                      ^ YAML generated from output JSON schema.
                    </sub>
                  </div>
                </div>
              }
              description={
                <div>
                  <Link to="https://github.com/zuccanium/Zuh">Zuh</Link> is a domain-specific programming language i made in C# to solve a problem in a bigger project.
                  <br />
                  <br />
                  i needed a way of specifying schemas for YAMLs that
                  1. wasn't as cumbersome to type as JSON schema and
                  2. could be easily used in the bigger project's unit tests with a mock file system.
                  since nothing fit those constraints, i made it myself!
                  the language has a CLI for compiling Zuh files and a Visual Studio Code extension for editing them.
                </div>
              }
            />
            <Project
              name="h-diminished"
              id="h-diminished"
              visual={
                <div>
                  <img src={hdim} />
                  <sub>^ example code being compiled and executed.</sub>
                </div>
              }
              description={
                <div>
                  <Link to="https://github.com/zuccanium/h-diminished">h-diminished</Link> is a bytecode-compiler written in a single TypeScript file for a C#-like programming language. 
                  <br />
                  <br />
                  i made this in a couple months during fall 2024 when i suddenly became fascinated with compilers.
                  it was done entirely within the <Link to="https://www.typescriptlang.org/play/">typescriptlang.org playground</Link> (i dont know why), and there were no libraries or frameworks used.
                  the extra symbols were added to make parsing easier.
                  <br />
                  <br />
                  there's a <Link to="/tools/h-diminished-compiler">demo page</Link> if you want to see it in action!
                </div>
              }
            />
            <Project
              name="TypeScript metaprogramming"
              id="typescript-metaprogramming"
              flipped
              visual={
                <div>
                  <img src={tsparser} />
                  <sub>^ parser combinator library created entirely within the type system, with a math parser to demonstrate it. (notice how it correctly calculates -(1 - 5) / (1 + 1) * 10 - 1 as 19.)</sub>
                </div>
              }
              description={
                <div>
                  i have a weird obsession with TypeScript metaprogramming (programming using TS's turing complete type system).
                  <br />
                  <br />
                  this started in very early 2023, when i implemented the <Link to="https://en.wikipedia.org/wiki/Xorshift">xorshift algorithm</Link> in the type system. since then, i've used the knowledge i gained from it in most other big TypeScript projects.
                  <br />
                  <br />
                  in mid 2026, during the process of making <Link to="#zuh">Zuh</Link>, i thought it would be fun to implement an entire parser combinator, so i stayed up really late (it was summer) and <Link to="https://github.com/zuccanium/typescript-type-system-parser-combinator">did that</Link>!
                  the the demo should be right next to this text.
                </div>
              }
            />
          </Category>
          <Category name="art">
            <Project
              name="GLSL shaders"
              id="glsl-shaders"
              visual={
                <div className="grid grid-cols-2 grid-rows-2 gap-2">
                  <div>
                    <AutoPlayVideo src={dentist} />
                    <sub><Link to="https://www.shadertoy.com/view/NclBz8">"evil dentist tunnel"</Link></sub>
                  </div>
                  <div>
                    <AutoPlayVideo src={glowtracer} />
                    <sub><Link to="https://www.shadertoy.com/view/sfScz1">"weird glow tracer thing"</Link></sub>
                  </div>
                  <div>
                    <img src={raytracer} />
                    <sub><Link to="https://www.shadertoy.com/view/f3BSRR">"ray buh again"</Link></sub>
                  </div>
                  <div>
                    <AutoPlayVideo src={threadspinner} />
                    <sub><Link to="https://www.shadertoy.com/view/fcByRt">"thread spinner sdajklfehfgl"</Link></sub>
                  </div>
                </div>
              }
              description={
                <div>
                  i've been teaching myself graphics programming for years, so i've learned how to create some pretty cool GLSL shaders.
                  <br />
                  <br />
                  each of these are rendered <b>entirely in <Link to="https://thebookofshaders.com/01/">fragment shaders</Link></b>.
                  to simplify, this means that for each pixel on the screen, i need to convert its position on screen (x, y) into a color (r, g, b, a), with minimal outside variables like time and screen resolution.
                  <br />
                  <br />
                  it's like drawing/painting with math and programming, and i love all of those things.
                </div>
              }
            />
            <Project
              name="FFT image distorting"
              id="fft-image-distortion"
              flipped
              visual={
                <div>
                  <img src={fft} />
                  <sub>^ the tool applied to a photo i took at the beach. i'm really proud of how this turned out.</sub>
                </div>
              }
              description={
                <div>
                  i built a tool that uses WebGPU to
                  compute the <Link to="https://en.wikipedia.org/wiki/Fast_Fourier_transform">Fast Fourier Transform</Link> of an image,
                  distort that,
                  and then undo the FFT to create some really weird results, all very efficiently on the GPU.
                  <br />
                  <br />
                  i even implemented <Link to="https://en.wikipedia.org/wiki/Chirp_Z-transform#:~:text=edit-,Bluestein%27s%20algorithm,-%5B7%5D">Bluestein's algorithm</Link> to make it support images of non-power-of-two dimensions.
                  (i promise this is <i>way</i> harder than it seems, and it required some crazy math.)
                </div>
              }
            />
          </Category>
          <Category name="miscellaneous">
            <Project
              name="Wind God Girl"
              id="wind-god-girl"
              visual={
                <div>
                  <iframe
                    className="w-full aspect-video"
                    src="https://www.youtube.com/embed/_8OKNtaExW8"
                    title="YouTube video player"
                    // frameborder="0"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    // referrerpolicy="strict-origin-when-cross-origin"
                    // allowfullscreen
                  />
                </div>
              }
              description={
                <div>
                  <Link to="https://gamebanana.com/mods/590855">Wind God Girl</Link> is a Celeste map i made for <Link to="https://gamebanana.com/jams/169">Music Translation Contest 3</Link> in spring 2025.
                  <br />
                  <br />
                  based on the song of the same name from <Link to="https://en.touhouwiki.net/wiki/Bohemian_Archive_in_Japanese_Red">Touhou Bunkachou ~ Bohemian Archive in Japanese Red</Link>,
                  the map uses <Link to="#gooberhelper">GooberHelper</Link> physics modifications,
                  custom-programmed graphics for the background and leaves,
                  and public assets/mechanics from the wider Celeste community.
                  <br />
                  <br />
                  the map got 31st in the contest with a total score of 8.5625, but i'm happy with that because my competition was really strong.
                </div>
              }
            />
          </Category>
        </div>
      </div>
    </main>
  );
}

export default Portfolio;