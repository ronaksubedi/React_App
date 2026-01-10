export default function Cards({ image, description }) {
  return (
    <div>
      <div>
        <div className="max-w-2xl bg-white border border-gray-200 rounded-lg shadow-md  flex flex-col items-center text-center hover:shadow-lg transition-shadow m-4">
          <img
            className="mb-3 w-full h-fit shadow-lg"
            src={image}
            alt="Card Image"
          />
          <p className="text-gray-700 text-left w-full p-2">{description}</p>
        </div>
      </div>
    </div>
  );
}
