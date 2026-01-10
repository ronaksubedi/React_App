export default function Table() {
  return (
    <div className="p-4">
      <h2 className="w-full text-center">Table</h2>
      <p className="w-full text-center">
        Don't worry. W3.CSS takes cares of your tables
      </p>
      <table className="w3-table-all w3-hoverable w3-striped w-full shadow-lg mt-4">
        <thead>
          <tr className="w3-light-grey text-left bg-black text-white border-b border-gray-300">
            <th className="px-4 py-2 ">First Name</th>
            <th className="px-4 py-2">Last Name</th>
            <th className="px-4 py-2">Points</th>
          </tr>
        </thead>
        <tbody>
          <tr className="border-b border-gray-300">
            <td className="px-4 py-2">Jill</td>
            <td className="px-4 py-2">Smith</td>
            <td className="px-4 py-2">50</td>
          </tr>
          <tr className="border-b border-gray-300">
            <td className="px-4 py-2">Eve</td>
            <td className="px-4 py-2">Jackson</td>
            <td className="px-4 py-2">94</td>
          </tr>
          <tr className="border-b border-gray-300">
            <td className="px-4 py-2">John</td>
            <td className="px-4 py-2">Doe</td>
            <td className="px-4 py-2">80</td>
          </tr>
        </tbody>
      </table>
    </div>
  );
}
