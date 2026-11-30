// Parent and Child Event Handling

// export const Child = (props) => {
//   return <button onClick={props.onClick}>Send message</button>;
// };

// export const Child = (props) => {
//   return <button onClick={props.onLike}>Like Post</button>;
// };

// export const Child = (props) => {
//   return <button onClick={props.notify}>Show Notification</button>;
// };

export const Child = (props) => {
  return (
    <div>
      <button onClick={props.onIncrease}>Increase</button>
      <button onClick={props.onDecrease}>Decrease</button>
      <p>Count: {props.onCount}</p>
    </div>
  );
};
