export default function HeroCard({ title, icon, description }) {
  return (
    <>
      <div className="w-full bg-white border border-gray-200 rounded-lg shadow-md p-6 flex flex-col items-center text-center hover:shadow-lg transition-shadow">
        <h2 className="text-black">{title}</h2>
        <div className="text-[140px]  my-4">{icon}</div>
        <p className="text-gray-700">{description}</p>
      </div>
    </>
  );
}
