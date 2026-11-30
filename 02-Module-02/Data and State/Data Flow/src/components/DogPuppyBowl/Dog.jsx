import { Puppy } from "./Puppy";

export const Dog = () => {
  let dog = {
    name: "Jackie",
    bowlShape: "Round",
    bowlStatus: "Full",
  };

  return (
    <div>
      <p>Dog name is: {dog.name}</p>
      <Puppy bowlShape={dog.bowlShape} bowlStatus={dog.bowlStatus} />
    </div>
  );
};
