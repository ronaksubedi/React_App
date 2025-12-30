export default function Resize() {
  return (
    <div className="w-full px-4 py-12">
      <h1 className="text-center text-4xl font-bold mb-4">
        Built-In Responsiveness
      </h1>
      <p className="text-center text-gray-700 mb-8">
        Resize the page to see the effect!
      </p>

      <div className="grid gap-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="bg-blue-600 text-white p-6 rounded">
            <h3 className="font-bold mb-4">w3-half</h3>
            <p className="mb-3">
              The w3-half class uses half (50%) of the screen window.
            </p>
            <p>
              On small screens (max 600 pixels) it automatically resizes to full
              screen width.
            </p>
          </div>
          <div className="bg-gray-200 text-gray-700 p-6 rounded flex items-center justify-center">
            <p className="font-bold">w3-half</p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="bg-green-600 text-white p-6 rounded">
            <h3 className="font-bold mb-4">w3-third</h3>
            <p className="mb-3">
              The w3-third class uses one third (33.33%) of the screen window.
            </p>
            <p>
              On small screens (max 600 pixels) it automatically resizes to full
              screen width.
            </p>
          </div>
          <div className="bg-gray-200 text-gray-700 p-6 rounded flex items-center justify-center">
            <p className="font-bold">w3-third</p>
          </div>
          <div className="bg-gray-200 text-gray-700 p-6 rounded flex items-center justify-center">
            <p className="font-bold">w3-third</p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
          <div className="bg-red-600 text-white p-6 rounded">
            <h3 className="font-bold mb-4">w3-quarter</h3>
            <p className="mb-3">
              The w3-quarter class uses one quarter (25%) of the screen window.
            </p>
            <p>
              On small screens (max 600 pixels) it automatically resizes to full
              screen width.
            </p>
          </div>
          <div className="bg-gray-200 text-gray-700 p-6 rounded flex items-center justify-center">
            <p className="font-bold">w3-quarter</p>
          </div>
          <div className="bg-gray-200 text-gray-700 p-6 rounded flex items-center justify-center">
            <p className="font-bold">w3-quarter</p>
          </div>
          <div className="bg-gray-200 text-gray-700 p-6 rounded flex items-center justify-center">
            <p className="font-bold">w3-quarter</p>
          </div>
        </div>
      </div>
    </div>
  );
}
