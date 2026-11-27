'use client';

import { useRouter } from 'next/navigation';
import { Trash2, Phone, MessageCircle, RotateCw, MessageSquare, Ban } from 'lucide-react';

export default function MemberCard({ member, onDelete, onToggleBlock }) {
  const router = useRouter();

  const handleOpenProfile = () => {
    router.push(`/members/${member.id}`);
  };

  const handleAction = (e, callback) => {
    e.stopPropagation();
    callback();
  };

  const cleanPhone = member.mobile ? member.mobile.replace(/\D/g, '') : '';

  return (
    <div
      onClick={handleOpenProfile}
      className={`cursor-pointer rounded-2xl border bg-[#111111] p-3 text-white transition ${
        member.blocked ? 'border-red-500' : 'border-[#84CC16] hover:border-lime-300'
      }`}
    >
      <div className="flex justify-end">
        <button
          type="button"
          onClick={(e) => handleAction(e, () => onDelete?.(member.id))}
          className="text-zinc-400 hover:text-red-500"
          aria-label="Delete member"
        >
          <Trash2 className="h-4 w-4" />
        </button>
      </div>

      <img
        src={member.avatar}
        alt={member.name}
        className="mx-auto mb-2 h-16 w-16 rounded-full border border-[#84CC16] object-cover"
      />

      <div className="space-y-1 text-[11px] leading-snug">
        <p>
          <span className="text-[#84CC16]">Name :</span> {member.name}
        </p>
        <p>
          <span className="text-[#84CC16]">M ID :</span> {member.memberNo}
        </p>
        <p>
          <span className="text-[#84CC16]">Plan Expiry :</span> {member.expiryDate}
        </p>
        <p>
          <span className="text-[#84CC16]">Due Amount :</span> {member.dueAmount}
        </p>
      </div>

      <div className="mt-3 grid grid-cols-5 gap-1 border-t border-zinc-800 pt-2 text-center text-[9px]">
        <button
          type="button"
          onClick={(e) => handleAction(e, () => (window.location.href = `tel:${cleanPhone}`))}
          className="flex flex-col items-center gap-0.5 hover:text-[#84CC16]"
        >
          <Phone className="h-3.5 w-3.5" />
          <span>Call</span>
        </button>

        <button
          type="button"
          onClick={(e) => handleAction(e, () => window.open(`https://wa.me/${cleanPhone}`, '_blank'))}
          className="flex flex-col items-center gap-0.5 hover:text-[#84CC16]"
        >
          <MessageCircle className="h-3.5 w-3.5" />
          <span>Whatsapp</span>
        </button>

        <button
          type="button"
          onClick={(e) => handleAction(e, handleOpenProfile)}
          className="flex flex-col items-center gap-0.5 hover:text-[#84CC16]"
        >
          <RotateCw className="h-3.5 w-3.5" />
          <span>Renew</span>
        </button>

        <button
          type="button"
          onClick={(e) => handleAction(e, () => (window.location.href = `sms:${cleanPhone}`))}
          className="flex flex-col items-center gap-0.5 hover:text-[#84CC16]"
        >
          <MessageSquare className="h-3.5 w-3.5" />
          <span>Message</span>
        </button>

        <button
          type="button"
          onClick={(e) => handleAction(e, () => onToggleBlock?.(member))}
          className={`flex flex-col items-center gap-0.5 ${
            member.blocked ? 'text-red-500' : 'hover:text-[#84CC16]'
          }`}
        >
          <Ban className="h-3.5 w-3.5" />
          <span>{member.blocked ? 'Unblock' : 'Block'}</span>
        </button>
      </div>
    </div>
  );
}