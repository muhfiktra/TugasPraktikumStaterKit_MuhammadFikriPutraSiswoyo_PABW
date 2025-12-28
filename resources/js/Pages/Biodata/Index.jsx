import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, Link, usePage, router } from '@inertiajs/react';

export default function Index({ auth }) {
    const { biodatas } = usePage().props;

    return (
        <AuthenticatedLayout
            user={auth.user}
            header={<h2 className="font-semibold text-xl text-gray-800 leading-tight">
                Biodata
            </h2>}
        >
            <Head title="Biodata" />

            <div className="py-12">
                <div className="max-w-7xl mx-auto sm:px-6 lg:px-8">
                    <div className="bg-white overflow-hidden shadow-sm sm:rounded-lg">
                        <div className="p-6 text-gray-900">

                            <Link
                                href="/biodata/create"
                                className="bg-blue-500 text-white px-4 py-2 rounded mb-4 inline-block"
                            >
                                Tambah Biodata
                            </Link>

                            <table className="w-full border mt-4">
                                <thead>
                                    <tr className="bg-gray-100">
                                        <th className="border px-2 py-1">Nama</th>
                                        <th className="border px-2 py-1">Tempat Lahir</th>
                                        <th className="border px-2 py-1">Tanggal Lahir</th>
                                        <th className="border px-2 py-1">Aksi</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {biodatas.length > 0 ? (
                                        biodatas.map((item) => (
                                            <tr key={item.id}>
                                                <td className="border px-2 py-1">{item.nama}</td>
                                                <td className="border px-2 py-1">{item.tempat_lahir}</td>
                                                <td className="border px-2 py-1">{item.tanggal_lahir}</td>
                                                <td className="border px-2 py-1">
                                                    <Link
                                                        href={`/biodata/${item.id}/edit`}
                                                        className="text-blue-600 mr-2"
                                                    >
                                                        Edit
                                                    </Link>
                                                    <button
                                                        onClick={() => {
                                                            if (confirm('Yakin hapus?')) {
                                                                router.delete(`/biodata/${item.id}`);
                                                            }
                                                        }}
                                                        className="text-red-600"
                                                    >
                                                        Hapus
                                                    </button>
                                                </td>
                                            </tr>
                                        ))
                                    ) : (
                                        <tr>
                                            <td colSpan="4" className="text-center py-4">
                                                Data belum ada
                                            </td>
                                        </tr>
                                    )}
                                </tbody>
                            </table>

                        </div>
                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
