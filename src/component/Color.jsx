export default function Color() {
  return (
    <>
      <p className="text-center text-[50px] gap-0 m-0 p-0">Colors</p>
      <div className="w-full h-10 mb-12 grid gap-0  sm:grid-cols-3 lg:grid-cols-6 px-4">
        <p className="bg-red-600 text-white text-">Red</p>
        <p className="bg-blue-600 text-white ">Blue</p>
        <p className="bg-gray-600 text-white">Blue Grey</p>
        <p className="bg-teal-600 text-white">Teal</p>
        <p className="bg-yellow-600 text-white">Yellow</p>
        <p className="bg-orange-600 text-black">Orange</p>
      </div>
    </>
  );
}
