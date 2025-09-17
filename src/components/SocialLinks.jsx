import React from "react";

export default function SocialLinks() {
  return (
    <div className="flex flex-col gap-3">
      <a
        className="text-indigo-600 hover:underline"
        href="https://www.linkedin.com/in/rushi-sagar-873b4b251/"
        target="_blank"
        rel="noopener noreferrer"
      >
        LinkedIn — rushi-sagar
      </a>

      <a
        className="text-gray-800 hover:underline"
        href="https://github.com/rushi1236"
        target="_blank"
        rel="noopener noreferrer"
      >
        GitHub — rushi1236
      </a>

      <a className="text-gray-600 hover:underline" href="mailto:licensed.gambler@gmail.com">
        licensed.gambler@gmail.com
      </a>
    </div>
  );
}
