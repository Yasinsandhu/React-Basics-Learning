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
  FunctionDeclarationPractice,
  FunctionExpressionPractice,
} from "./components/WaysToWriteEventHandlers";
import { LoginPractice, TogglePractice } from "./components/ErrorHandling";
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
      <FunctionDeclarationPractice />
      <br />
      <FunctionExpressionPractice />
      <LoginPractice />
      <TogglePractice />
    </div>
  );
}

export default App;
