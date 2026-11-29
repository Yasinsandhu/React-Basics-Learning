import {
  AddCart,
  MousePractice,
  DoubleClickPractice,
  KeyboardEvents,
  EventChallenge,
} from "./components/ButtonClickPractice";
import { Parent } from "./components/Parent";

function App() {
  return (
    <div>
      <AddCart />
      <MousePractice />
      <DoubleClickPractice />
      <KeyboardEvents />
      <EventChallenge />
      <Parent />
    </div>
  );
}

export default App;
