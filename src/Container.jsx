export default function Container() {
  return (
    <>
      <div className="w-full mx-auto my-12 p-6 border border-gray-300 rounded-lg shadow-lg">
        <h2 className="text-2xl text-center">Container</h2>
        <p className="mb-4 text-center">
          Use containers to create headers, sections and footers.
        </p>
        <h1 className="text-3xl bg-[#74828E] h-15 items-center-safe py-2.5 text-white mb-2">
          Header
        </h1>
        <h3 className="text-3xl  mb-2">London</h3>
        <p className=" mb-3 text-gray-700">
          London is the capital city of England. It is the most populous city in
          the United Kingdom, with a metropolitan area of over 13 million
          inhabitants. <br /> <br />
          Standing on the River Thames, London has been a major settlement for
          two millennia, its history going back to its founding by the Romans,
          who named it Londinium.
          <br /> <br />
          By the way, you can add a close icon to all containers if you want the
          ability to hide them. Look to your right!
        </p>
        <p className=" bg-[#74828E] h-20 py-2.5 mb-2">
          <span className="text-xl  text-white"> Footer</span> <br />
          <span className="text-gray-300">Footer information goes here</span>
        </p>
      </div>
    </>
  );
}
