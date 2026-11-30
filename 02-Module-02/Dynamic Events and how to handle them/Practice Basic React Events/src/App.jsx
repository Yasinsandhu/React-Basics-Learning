import {
  AddCart,
  MousePractice,
  DoubleClickPractice,
  KeyboardEvents,
  EventChallenge,
} from "./components/ButtonClickPractice";
import { Parent } from "./components/Parent";
import {
  InlineHandlerPractice,
  InlineArrowPractice,
} from "./components/WaysToWriteEventHandlers";

function App() {
  return (
    <div>
      <AddCart />
      <MousePractice />
      <DoubleClickPractice />
      <KeyboardEvents />
      <EventChallenge />
      <Parent />
      <InlineHandlerPractice />
      <InlineArrowPractice />
    </div>
  );
}

export default App;
