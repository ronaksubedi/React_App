import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faBars } from "@fortawesome/free-solid-svg-icons";

export default function Sidebar({ onClose }) {
  return (
    <div className="w-64 h-screen bg-gray-800 text-white p-5 fixed left-0 top-0 shadow-lg">
      <button
        onClick={onClose}
        className="absolute left-0 top-0 text-2xl sm:text-3xl cursor-pointer px-3 py-2  rounded"
      >
        <FontAwesomeIcon icon={faBars} />
      </button>
      <ul className="space-y-3 mt-8">
        <li>link 1</li>
        <li>link 2</li>
        <li>link 3</li>
        <li>link 4</li>
      </ul>
    </div>
  );
}
