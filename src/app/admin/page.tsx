'use client';

import { useState, useEffect, useRef } from 'react';
import { Trash2, Upload, Settings } from 'lucide-react';

export default function AdminPage() {
    const [config, setConfig] = useState<any>(null);
    const [slides, setSlides] = useState<any[]>([]);
    const [responses, setResponses] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);

    // Form states
    const [finalQuestion, setFinalQuestion] = useState('');
    const [yesText, setYesText] = useState('');
    const [noText, setNoText] = useState('');

    // Slide form
    const [caption, setCaption] = useState('');
    const [effect, setEffect] = useState('fade');
    const [file, setFile] = useState<File | null>(null);
    const [uploading, setUploading] = useState(false);

    useEffect(() => {
        fetchData();
    }, []);

    const fetchData = async () => {
        setLoading(true);
        const [configRes, slidesRes, responsesRes] = await Promise.all([
            fetch('/api/config'),
            fetch('/api/slides'),
            fetch('/api/responses')
        ]);
        const configData = await configRes.json();
        const slidesData = await slidesRes.json();
        const responsesData = await responsesRes.json();

        setConfig(configData);
        setSlides(slidesData);
        setResponses(responsesData);
        setFinalQuestion(configData.finalQuestion || '');
        setYesText(configData.yesText || '');
        setNoText(configData.noText || '');
        setLoading(false);
    };

    const saveConfig = async () => {
        await fetch('/api/config', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ finalQuestion, yesText, noText })
        });
        alert('Settings saved!');
    };

    const handleAddSlide = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!file) return alert('Please select an image');

        setUploading(true);
        try {
            // 1. Upload Image
            const formData = new FormData();
            formData.append('file', file);
            const uploadRes = await fetch('/api/upload', {
                method: 'POST',
                body: formData,
            });
            const uploadData = await uploadRes.json();

            if (!uploadRes.ok) throw new Error(uploadData.error);

            // 2. Create Slide
            const slideRes = await fetch('/api/slides', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    imageUrl: uploadData.imageUrl,
                    caption,
                    effect
                })
            });

            if (slideRes.ok) {
                setFile(null);
                setCaption('');
                fetchData();
            }
        } catch (err) {
            alert('Error uploading slide');
        }
        setUploading(false);
    };

    const deleteSlide = async (id: string) => {
        if (!confirm('Are you sure you want to delete this slide?')) return;
        await fetch(`/api/slides/${id}`, { method: 'DELETE' });
        fetchData();
    };

    if (loading) return <div className="p-10 text-center text-gray-500">Loading...</div>;

    return (
        <div className="min-h-screen bg-gray-50 text-gray-800 p-8 font-sans">
            <div className="max-w-4xl mx-auto space-y-8">

                <div className="flex items-center justify-between">
                    <h1 className="text-3xl font-bold flex items-center gap-2">
                        <Settings className="w-8 h-8 text-pink-500" />
                        Website Admin Panel
                    </h1>
                    <a href="/" target="_blank" className="text-pink-500 hover:underline font-medium">
                        View Live Site →
                    </a>
                </div>

                {/* User Responses */}
                <section className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
                    <h2 className="text-xl font-semibold mb-4 border-b pb-2">User Responses</h2>
                    {responses.length === 0 ? (
                        <p className="text-gray-500 italic text-sm">No responses yet. Send the frontend to your partner!</p>
                    ) : (
                        <div className="overflow-x-auto border rounded-xl overflow-hidden">
                            <table className="w-full text-left text-sm text-gray-700">
                                <thead className="bg-gray-50 text-gray-900 border-b">
                                    <tr>
                                        <th className="px-4 py-3 font-semibold">Name</th>
                                        <th className="px-4 py-3 font-semibold">Answer</th>
                                        <th className="px-4 py-3 font-semibold">Time</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-gray-100 bg-white">
                                    {responses.map((res: any) => (
                                        <tr key={res.id} className="hover:bg-gray-50/50 transition">
                                            <td className="px-4 py-3 font-medium text-gray-900">{res.name}</td>
                                            <td className="px-4 py-3">
                                                <span className={`px-2 py-1 rounded-full text-xs font-medium ${res.answer === config?.yesText ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                                                    {res.answer}
                                                </span>
                                            </td>
                                            <td className="px-4 py-3 text-gray-500 whitespace-nowrap">
                                                {new Date(res.createdAt).toLocaleString()}
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    )}
                </section>

                {/* Global Settings */}
                <section className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
                    <h2 className="text-xl font-semibold mb-4 border-b pb-2">Global Settings (Final Screen)</h2>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Final Question</label>
                            <input
                                type="text"
                                value={finalQuestion}
                                onChange={e => setFinalQuestion(e.target.value)}
                                className="w-full border rounded-lg p-2 focus:ring-2 focus:ring-pink-300 outline-none"
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Yes Button Text</label>
                            <input
                                type="text"
                                value={yesText}
                                onChange={e => setYesText(e.target.value)}
                                className="w-full border rounded-lg p-2 focus:ring-2 focus:ring-pink-300 outline-none"
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">No Button Text</label>
                            <input
                                type="text"
                                value={noText}
                                onChange={e => setNoText(e.target.value)}
                                className="w-full border rounded-lg p-2 focus:ring-2 focus:ring-pink-300 outline-none"
                            />
                        </div>
                    </div>
                    <button onClick={saveConfig} className="bg-gray-900 text-white px-4 py-2 rounded-lg hover:bg-gray-800 transition">
                        Save Settings
                    </button>
                </section>

                {/* Slides Manager */}
                <section className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
                    <h2 className="text-xl font-semibold mb-4 border-b pb-2">Gallery Slides</h2>

                    <div className="space-y-4 mb-8">
                        {slides.length === 0 ? (
                            <p className="text-gray-500 italic text-sm">No slides added yet. Add your first memory below!</p>
                        ) : (
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                {slides.map((slide, index) => (
                                    <div key={slide.id} className="flex gap-4 p-4 border rounded-xl items-center relative group bg-gray-50">
                                        <img src={slide.imageUrl} alt="" className="w-20 h-20 object-cover rounded-lg shadow-sm" />
                                        <div className="flex-1">
                                            <p className="font-medium text-gray-900 line-clamp-1">{slide.caption || 'No caption'}</p>
                                            <span className="text-xs bg-gray-200 text-gray-700 px-2 py-0.5 rounded-full mt-1 inline-block">
                                                {slide.effect} effect
                                            </span>
                                        </div>
                                        <button
                                            onClick={() => deleteSlide(slide.id)}
                                            className="p-2 text-red-500 hover:bg-red-50 rounded-lg transition"
                                            title="Delete Slide"
                                        >
                                            <Trash2 className="w-5 h-5" />
                                        </button>
                                        <div className="absolute -top-2 -left-2 w-6 h-6 bg-gray-900 text-white flex items-center justify-center rounded-full text-xs font-bold shadow-sm">
                                            {index + 1}
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>

                    <form onSubmit={handleAddSlide} className="border-2 border-dashed border-gray-200 rounded-xl p-6 bg-gray-50/50">
                        <h3 className="text-lg font-medium mb-4 flex items-center gap-2">
                            <Upload className="w-5 h-5 text-gray-500" />
                            Add New Slide
                        </h3>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Image</label>
                                <input
                                    type="file"
                                    accept="image/*"
                                    onChange={e => setFile(e.target.files?.[0] || null)}
                                    className="w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-pink-50 file:text-pink-700 hover:file:bg-pink-100 cursor-pointer"
                                    required
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Caption (Optional)</label>
                                <input
                                    type="text"
                                    value={caption}
                                    onChange={e => setCaption(e.target.value)}
                                    placeholder="e.g. Our first date!"
                                    className="w-full border rounded-lg p-2 focus:ring-2 focus:ring-pink-300 outline-none"
                                />
                            </div>
                            <div className="md:col-span-2">
                                <label className="block text-sm font-medium text-gray-700 mb-1">Entrance Effect</label>
                                <select
                                    value={effect}
                                    onChange={e => setEffect(e.target.value)}
                                    className="w-full border rounded-lg p-2 focus:ring-2 focus:ring-pink-300 outline-none"
                                >
                                    <option value="fade">Fade In</option>
                                    <option value="slide_up">Slide Up</option>
                                    <option value="zoom">Zoom In</option>
                                </select>
                            </div>
                        </div>
                        <button
                            type="submit"
                            disabled={uploading}
                            className="mt-6 w-full bg-pink-500 text-white font-medium px-4 py-2.5 rounded-lg hover:bg-pink-600 transition disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                            {uploading ? 'Uploading...' : 'Upload & Add Slide'}
                        </button>
                    </form>

                </section>
            </div>
        </div>
    );
}
