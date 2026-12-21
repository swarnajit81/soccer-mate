import { Quiz } from "./quiz";

export default function Home() {
  return (
    <main>
      <h1>Soccer Mate</h1>
      <p className="lead">Answer five questions and get the five boots that suit how and where you play.</p>
      <Quiz />
    </main>
  );
}
