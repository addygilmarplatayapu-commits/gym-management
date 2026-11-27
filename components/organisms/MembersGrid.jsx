"use client";
import { useState } from "react";
import MemberCard from "../molecules/MemberCard";

export default function MembersGrid({ members = [] }) {
  const [list, setList] = useState(members);

  const handleDeleted = (deletedId) => {
    setList((prev) => prev.filter((item) => item.id !== deletedId));
  };

  return (
    <div className="grid grid-cols-2 gap-3 p-3 pb-24">
      {list.map((member) => (
        <MemberCard
          key={member.id}
          member={member}
          onDeleted={handleDeleted}
        />
      ))}
    </div>
  );
}