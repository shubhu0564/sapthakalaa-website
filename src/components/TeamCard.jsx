
import { Link } from "react-router-dom";

export function TeamCard({ member }) {
  const destination = member.href || `/people/${member.id}`;

  return (
    <Link
      to={destination}
      className="group block min-w-0"
      aria-label={`View ${member.name} profile`}
    >
      <div className="aspect-[4/4.2] w-full overflow-hidden bg-[#f1f0ed]">
        <img
          src={member.image}
          alt={member.name}
          loading="lazy"
          className="h-full w-full object-cover grayscale transition duration-500 group-hover:scale-[1.03] group-hover:grayscale-0"
        />
      </div>

      <div className="pt-3">
        <h3 className="text-lg font-medium text-[#211911]">
          {member.name}
        </h3>

        <p className="mt-1 text-sm text-gray-500">
          {member.role}
        </p>
      </div>
    </Link>
  );
}
