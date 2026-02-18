import SmoothScrollProvider from "../components/SmoothScrollProvider";
import { Board } from "../components/Board";

export default function BoardPage() {
  return (
    <SmoothScrollProvider>
      <main>
        <Board />
      </main>
    </SmoothScrollProvider>
  );
}
