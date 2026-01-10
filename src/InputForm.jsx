export default function InputForm() {
  return (
    <div className="p-4">
      <h2 className="text-center text-2xl font-bold mb-6">Forms and Lists</h2>

      <div className="flex gap-4">
        <div className="flex-1 border border-gray-300 p-6 shadow-md">
          <h3 className="text-xl font-semibold mb-4">Input Form</h3>

          <label className="block mb-2 text-sm">Name</label>
          <input
            type="text"
            className="w-full border border-gray-300 p-2 mb-4"
          />

          <label className="block mb-2 text-sm">Email</label>
          <input
            type="email"
            className="w-full border border-gray-300 p-2 mb-4"
          />

          <label className="block mb-2 text-sm">Subject</label>
          <input
            type="text"
            className="w-full border border-gray-300 p-2 mb-4"
          />

          <div className="flex gap-8">
            <div>
              <div className="flex items-center mb-2">
                <input
                  type="checkbox"
                  id="milk"
                  defaultChecked
                  className="mr-2 w-4 h-4"
                />
                <label htmlFor="milk">Milk</label>
              </div>
              <div className="flex items-center mb-2">
                <input type="checkbox" id="sugar" className="mr-2 w-4 h-4" />
                <label htmlFor="sugar">Sugar</label>
              </div>
              <div className="flex items-center mb-2">
                <input
                  type="checkbox"
                  id="lemon"
                  disabled
                  className="mr-2 w-4 h-4"
                />
                <label htmlFor="lemon" className="text-gray-400">
                  Lemon (Disabled)
                </label>
              </div>
            </div>

            <div>
              <div className="flex items-center mb-2">
                <input
                  type="radio"
                  id="male"
                  name="gender"
                  defaultChecked
                  className="mr-2 w-4 h-4"
                />
                <label htmlFor="male">Male</label>
              </div>
              <div className="flex items-center mb-2">
                <input
                  type="radio"
                  id="female"
                  name="gender"
                  className="mr-2 w-4 h-4"
                />
                <label htmlFor="female">Female</label>
              </div>
              <div className="flex items-center mb-2">
                <input
                  type="radio"
                  id="unknown"
                  name="gender"
                  disabled
                  className="mr-2 w-4 h-4"
                />
                <label htmlFor="unknown" className="text-gray-400">
                  Don't know (Disabled)
                </label>
              </div>
            </div>
          </div>
        </div>

        <div className="flex-1 border border-gray-300 p-6 shadow-md">
          <h3 className="text-xl font-semibold mb-4">Lists</h3>

          <ul className="mb-6">
            <li className="py-2 border-b border-gray-200">Jill</li>
            <li className="py-2 border-b border-gray-200">Eve</li>
            <li className="py-2 border-b border-gray-200">Adam</li>
          </ul>

          <ul className="border border-gray-300">
            <li className="py-2 px-4 bg-black text-white">Jill</li>
            <li className="py-2 px-4 border-b border-gray-300">Eve</li>
            <li className="py-2 px-4 border-b border-gray-300">Adam</li>
            <li className="py-2 px-4">Steve</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
