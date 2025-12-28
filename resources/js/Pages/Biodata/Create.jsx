import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, router } from '@inertiajs/react';
import { useState } from 'react';

export default function Create({ auth }) {
    const [form, setForm] = useState({
        nama: '',
        tempat_lahir: '',
        tanggal_lahir: '',
    });

    function submit(e) {
        e.preventDefault();
        router.post('/biodata', form);
    }

    return (
        <AuthenticatedLayout
            user={auth.user}
            header={
                <h2 className="font-semibold text-xl text-gray-800 leading-tight">
                    Tambah Biodata
                </h2>
            }
        >
            <Head title="Tambah Biodata" />

            <div className="py-12">
                <div className="max-w-7xl mx-auto sm:px-6 lg:px-8">
                    <div className="bg-white shadow-sm sm:rounded-lg">
                        <div className="p-6 text-gray-900">

                            <form onSubmit={submit}>
                                <div className="mb-4">
                                    <label className="block">Nama</label>
                                    <input
                                        type="text"
                                        className="w-full border rounded px-3 py-2"
                                        onChange={(e) =>
                                            setForm({ ...form, nama: e.target.value })
                                        }
                                    />
                                </div>

                                <div className="mb-4">
                                    <label className="block">Tempat Lahir</label>
                                    <input
                                        type="text"
                                        className="w-full border rounded px-3 py-2"
                                        onChange={(e) =>
                                            setForm({ ...form, tempat_lahir: e.target.value })
                                        }
                                    />
                                </div>

                                <div className="mb-4">
                                    <label className="block">Tanggal Lahir</label>
                                    <input
                                        type="date"
                                        className="w-full border rounded px-3 py-2"
                                        onChange={(e) =>
                                            setForm({ ...form, tanggal_lahir: e.target.value })
                                        }
                                    />
                                </div>

                                <button
                                    type="submit"
                                    className="bg-blue-500 text-white px-4 py-2 rounded"
                                >
                                    Simpan
                                </button>
                            </form>

                        </div>
                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
