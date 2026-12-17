import { Button } from '../components/Button';

export default function NotFound() {
  return (
    <section className="notfound">
      <div className="container">
        <p className="notfound__code" aria-hidden="true">
          4<span>0</span>4
        </p>
        <h1>This page didn’t make it to page one.</h1>
        <p>The link may be old or mistyped. Everything that does exist is one click away.</p>
        <Button to="/">Back to YourRankBuddy</Button>
      </div>
    </section>
  );
}
