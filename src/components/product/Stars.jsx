export default function Stars({ rating }) {
  const percent = (rating / 5) * 100;
  const stars = "★★★★★";

  return (
    <div className="relative inline-block text-lg leading-none tracking-wide">
      <span className="text-gray-300">{stars}</span>
      <span
        className="absolute left-0 top-0 overflow-hidden text-[#FFAD33]"
        style={{ width: `${percent}%` }}
      >
        {stars}
      </span>
    </div>
  );
}