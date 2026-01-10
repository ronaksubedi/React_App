import Cards from "./component/Cards";

export default function PaperCard() {
  return (
    <>
      <h2 className="w-full flex items-center justify-center">
        Paper Like Cards with Shadows
      </h2>
      <div className="grid grid-cols-3 ">
        <Cards
          image="https://www.w3schools.com/w3images/car.jpg"
          description="w3-card"
        />
        <Cards
          image="https://www.w3schools.com/w3images/car.jpg"
          description="w3-card-4"
        />
        <Cards
          image="https://www.w3schools.com/w3images/car.jpg"
          description="w3-card-4"
        />
      </div>
    </>
  );
}
