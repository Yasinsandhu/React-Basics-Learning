import { Bowl } from "./Bowl";

export const Puppy = (props) => {
  return (
    <div>
      <Bowl bowlShape={props.bowlShape} bowlStatus={props.bowlStatus} />
    </div>
  );
};
