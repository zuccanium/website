import { Link } from "react-router";

function NotFound() {
  return (
    <main>
      <div className="h-8" />
      <section className="p-2">
        <h1>not found :(</h1>
        <p>this means that either</p>
        <ul className="list-disc list-inside px-2">
          <li>i haven't implemented this page yet.</li>
          <li>you somehow typed in a url wrong.</li>
        </ul>
        <br />
        <p>you can <Link to="/">return to the homepage</Link> if you don't want to stick around...</p>
      </section>
    </main>
  );
}

export default NotFound;