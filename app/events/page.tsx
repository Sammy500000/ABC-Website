import SmoothScrollProvider from "../components/SmoothScrollProvider";
import { Events } from "../components/Events";

export default function EventsPage() {
  return (
    <SmoothScrollProvider>
      <main>
        <Events />
      </main>
    </SmoothScrollProvider>
  );
}
