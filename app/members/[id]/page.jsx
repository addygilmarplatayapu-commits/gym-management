'use client';

import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import GymLogo from '@/components/atoms/GymLogo';
import { getMemberById, updateMember, deleteMember } from '@/services/api';

export default function MemberInformationPage() {
    const { id } = useParams();
    const router = useRouter();

    const [member, setMember] = useState(null);
    const [loading, setLoading] = useState(true);
    const [extraInfo, setExtraInfo] = useState('');

    useEffect(() => {
        if (!id) return;
        setLoading(true);

        getMemberById(id)
            .then((data) => {
                setMember(data);
                setExtraInfo(data.address || '');
                setLoading(false);
            })
            .catch((err) => {
                console.error(err);
                setLoading(false);
            });
    }, [id]);

    const handleSaveChanges = async (updatedData) => {
        try {
            const saved = await updateMember(member.id, updatedData);
            setMember(saved);
        } catch (err) {
            console.error(err);
        }
    };

    const [deleting, setDeleting] = useState(false);

    const handleDelete = async () => {
        if (!member?.id || deleting) return;

        try {
            setDeleting(true);
            await deleteMember(member.id);
            router.push('/');
            router.refresh();
        } catch (err) {
            console.error('Error al eliminar:', err);
            setDeleting(false);
        }
    };


    if (loading) {
        return (
            <div className="flex min-h-screen items-center justify-center bg-black text-[#84CC16]">
                Cargando información...
            </div>
        );
    }

    if (!member) {
        return (
            <div className="min-h-screen bg-black p-6 text-white">
                <p>No se encontró el miembro.</p>
                <button
                    type="button"
                    onClick={() => router.back()}
                    className="mt-3 rounded bg-[#84CC16] px-4 py-2 font-semibold text-black"
                >
                    Volver
                </button>
            </div>
        );
    }

    const cleanPhone = member.mobile ? member.mobile.replace(/\D/g, '') : '';
    const isPersonal = member.trainingType?.toLowerCase().includes('personal');

    return (
        <div className="mx-auto min-h-screen max-w-[420px] bg-black pb-8 text-white">
            {/* Header superior verde lima */}
            <header className="bg-[#84CC16] text-black">
                <div className="flex justify-center pt-2 pb-1">
                    <div className="scale-75">
                        <GymLogo />
                    </div>
                </div>

                <div className="relative flex items-center px-4 pb-3 pt-1">
                    <button
                        type="button"
                        onClick={() => router.back()}
                        className="text-2xl font-bold leading-none text-black hover:opacity-75"
                        aria-label="Volver"
                    >
                        &lt;
                    </button>
                    <h1 className="w-full text-center text-lg font-bold tracking-tight">
                        Member Information
                    </h1>
                </div>
            </header>

            {/* Tarjeta de detalle */}
            <main className="mt-4 px-3">
                <div className="rounded-2xl border border-[#84CC16] bg-black p-4">
                    <div className="flex justify-end">
                        <button
                            type="button"
                            disabled={deleting}
                            onClick={handleDelete}
                            className="text-base text-white hover:text-red-500 disabled:opacity-50"
                            title="Eliminar miembro"
                        >
                            🗑️
                        </button>
                    </div>

                    <div className="mb-4 flex justify-center">
                        <img
                            src={member.avatar}
                            alt={member.name}
                            className="h-20 w-20 rounded-full border border-zinc-700 object-cover"
                        />
                    </div>

                    <div className="space-y-2 text-sm">
                        <p>
                            <span className="font-medium text-[#84CC16]">Name :</span> {member.name}
                        </p>
                        <p className="flex items-center gap-1.5">
                            <span className="text-[#84CC16]">🪪</span>
                            <span className="font-medium text-[#84CC16]">M ID :</span> {member.memberNo}
                        </p>
                        <p>
                            <span className="font-medium text-[#84CC16]">Plan Expiry :</span> {member.expiryDate}
                        </p>
                        <p>
                            <span className="font-medium text-[#84CC16]">Due Amount :</span> {member.dueAmount}
                        </p>

                        {/* Training -: Trainer / Personal */}
                        <div className="flex flex-wrap items-center gap-4 pt-1">
                            <span className="font-medium text-[#84CC16]">Training -:</span>

                            <label className="flex cursor-pointer items-center gap-1.5 text-[#84CC16]">
                                <input
                                    type="radio"
                                    name="training"
                                    checked={!isPersonal}
                                    onChange={() => handleSaveChanges({ ...member, trainingType: 'Trainer' })}
                                    className="h-4 w-4 accent-white"
                                />
                                <span>Trainer</span>
                            </label>

                            <label className="flex cursor-pointer items-center gap-1.5 text-[#84CC16]">
                                <input
                                    type="radio"
                                    name="training"
                                    checked={isPersonal}
                                    onChange={() => handleSaveChanges({ ...member, trainingType: 'Personal' })}
                                    className="h-4 w-4 accent-white"
                                />
                                <span>Personal</span>
                            </label>
                        </div>

                        <p className="pt-1">
                            <span className="font-medium text-[#84CC16]">Plan -:</span>{' '}
                            <span className="ml-2 text-white">{member.plan}</span>
                        </p>
                        <p>
                            <span className="font-medium text-[#84CC16]">Batch Time -:</span>{' '}
                            <span className="ml-2 text-white">{member.batchTime}</span>
                        </p>

                        {/* Measurement -: */}
                        <div className="grid grid-cols-12 items-start gap-2 pt-2">
                            <span className="col-span-4 font-medium text-[#84CC16]">Measurement -:</span>

                            <div className="col-span-8 space-y-2 text-xs">
                                <div className="grid grid-cols-2 gap-2">
                                    <div className="border-b border-dotted border-zinc-500 pb-0.5">
                                        <span className="text-[#84CC16]">Height :</span> {member.height}
                                    </div>
                                    <div className="border-b border-dotted border-zinc-500 pb-0.5">
                                        <span className="text-[#84CC16]">Weight :</span> {member.weight}
                                    </div>
                                </div>

                                <div className="grid grid-cols-2 gap-2">
                                    <div className="border-b border-dotted border-zinc-500 pb-0.5">
                                        <span className="text-[#84CC16]">Chest :</span> {member.chest}
                                    </div>
                                    <div className="border-b border-dotted border-zinc-500 pb-0.5">
                                        <span className="text-[#84CC16]">Waist :</span> {member.waist}
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Add Information -: */}
                        <div className="grid grid-cols-12 items-center gap-2 pt-3">
                            <label htmlFor="add-info" className="col-span-4 font-medium text-[#84CC16]">
                                Add Information -:
                            </label>
                            <input
                                id="add-info"
                                type="text"
                                value={extraInfo}
                                onChange={(e) => setExtraInfo(e.target.value)}
                                onBlur={() => handleSaveChanges({ ...member, address: extraInfo })}
                                className="col-span-8 border-b border-dotted border-zinc-500 bg-transparent pb-0.5 text-xs text-white focus:border-[#84CC16] focus:outline-none"
                            />
                        </div>
                    </div>

                    {/* Barra inferior de acciones */}
                    <div className="mt-10 grid grid-cols-5 gap-1 pt-4 text-center text-[11px] text-white">
                        <button
                            type="button"
                            onClick={() => (window.location.href = `tel:${cleanPhone}`)}
                            className="flex flex-col items-center gap-1 hover:text-[#84CC16]"
                        >
                            <span className="text-lg">📞</span>
                            <span>Call</span>
                        </button>

                        <button
                            type="button"
                            onClick={() => window.open(`https://wa.me/${cleanPhone}`, '_blank')}
                            className="flex flex-col items-center gap-1 hover:text-[#84CC16]"
                        >
                            <span className="text-lg">💬</span>
                            <span>Whatsapp</span>
                        </button>

                        <button
                            type="button"
                            onClick={() => handleSaveChanges({ ...member, dueAmount: 0 })}
                            className="flex flex-col items-center gap-1 hover:text-[#84CC16]"
                        >
                            <span className="text-lg">🔄</span>
                            <span>Renew Plan</span>
                        </button>

                        <button
                            type="button"
                            onClick={() => (window.location.href = `sms:${cleanPhone}`)}
                            className="flex flex-col items-center gap-1 hover:text-[#84CC16]"
                        >
                            <span className="text-lg">💬</span>
                            <span>Message</span>
                        </button>

                        <button
                            type="button"
                            onClick={() => handleSaveChanges({ ...member, blocked: !member.blocked })}
                            className={`flex flex-col items-center gap-1 ${member.blocked ? 'text-red-500' : 'hover:text-[#84CC16]'
                                }`}
                        >
                            <span className="text-lg">🚫</span>
                            <span>{member.blocked ? 'Unblock' : 'Block'}</span>
                        </button>
                    </div>
                </div>
            </main>
        </div>
    );
}