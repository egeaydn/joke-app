'use client';
import React, { useState } from 'react';
import { categories } from '@/config/site';

function JokeFetcher() {
  type JokeApiResponse = {
    error: boolean;
    category: string;
    type: 'single' | 'twopart';
    joke?: string;
    setup?: string;
    delivery?: string;
    flags: Record<string, boolean>;
    id: number;
    safe: boolean;
    lang: string;
  };


  const [loading, setLoading] = useState(false);
  const [joke1, setJoke1] = useState<JokeApiResponse | null>(null);
  const [joke2, setJoke2] = useState<JokeApiResponse | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [category1, setCategory1] = useState('Any');
  const [category2, setCategory2] = useState('Any');


  const fetchJokes = async () => {
    setLoading(true);
    setError(null);
    try {
      const res1 = await fetch(`https://v2.jokeapi.dev/joke/${category1}`);
      const data1 = await res1.json();
      if (data1.error) throw new Error('API Error');
      setJoke1(data1);

      const res2 = await fetch(`https://v2.jokeapi.dev/joke/${category2}`);
      const data2 = await res2.json();
      if (data2.error) throw new Error('API Error');
      setJoke2(data2);
    } catch (err) {
      setError('Şakalar alınamadı.');
      setJoke1(null);
      setJoke2(null);
    }
    setLoading(false);
  };

  return (
    <div className="w-full max-w-2xl mx-auto p-8 bg-gradient-to-br from-yellow-100 via-pink-100 to-blue-100 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 rounded-2xl shadow-2xl border-4 border-yellow-400 dark:border-pink-600">
      <h2 className="text-3xl font-extrabold text-center mb-6 text-pink-700 dark:text-yellow-300 tracking-tight drop-shadow-lg">
        Şaka Makinesi 🎉
      </h2>
      <div className="flex flex-col gap-6">
        <div className="flex flex-col md:flex-row gap-6">
          <div className="flex-1">
            <label className="block mb-2 text-lg font-semibold text-blue-700 dark:text-yellow-300">Kategori 1</label>
            <select
              className="w-full p-3 rounded-lg border-2 border-blue-300 dark:border-yellow-600 bg-white dark:bg-gray-800 text-lg dark:text-white focus:ring-2 focus:ring-pink-400"
              value={category1}
              onChange={e => setCategory1(e.target.value)}
            >
              <option value="Any">Tümü</option>
              {categories.map((cat: string) => (
                <option key={cat} value={cat}>{cat}</option>
              ))}
            </select>
          </div>
          <div className="flex-1">
            <label className="block mb-2 text-lg font-semibold text-pink-700 dark:text-yellow-300">Kategori 2</label>
            <select
              className="w-full p-3 rounded-lg border-2 border-pink-300 dark:border-yellow-600 bg-white dark:bg-gray-800 text-lg dark:text-white focus:ring-2 focus:ring-blue-400"
              value={category2}
              onChange={e => setCategory2(e.target.value)}
            >
              <option value="Any">Tümü</option>
              {categories.map((cat: string) => (
                <option key={cat} value={cat}>{cat}</option>
              ))}
            </select>
          </div>
        </div>
        <button
          className="w-full py-3 text-xl font-bold bg-gradient-to-r from-pink-500 to-blue-500 text-white rounded-xl shadow-lg hover:scale-105 transition-transform duration-200"
          onClick={fetchJokes}
          disabled={loading}
        >
          {loading ? 'Yükleniyor...' : 'Şakaları Getir'}
        </button>
        {error && <div className="text-red-600 text-center font-semibold mt-2">{error}</div>}
        <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-8">
          {joke1 && (
            <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-lg border-2 border-blue-200 dark:border-yellow-700">
              <div className="text-lg font-bold mb-3 text-blue-700 dark:text-yellow-300">Şaka 1</div>
              {joke1.type === 'single' ? (
                <p className="text-xl font-semibold text-gray-800 dark:text-white">{joke1.joke}</p>
              ) : (
                <>
                  <p className="font-semibold text-lg text-gray-700 dark:text-yellow-200">{joke1.setup}</p>
                  <p className="mt-2 text-pink-700 dark:text-pink-300 text-lg">Cevap: {joke1.delivery}</p>
                </>
              )}
              <div className="mt-3 text-xs text-gray-500 dark:text-gray-400">Kategori: {joke1.category}</div>
            </div>
          )}
          {joke2 && (
            <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-lg border-2 border-pink-200 dark:border-yellow-700">
              <div className="text-lg font-bold mb-3 text-pink-700 dark:text-yellow-300">Şaka 2</div>
              {joke2.type === 'single' ? (
                <p className="text-xl font-semibold text-gray-800 dark:text-white">{joke2.joke}</p>
              ) : (
                <>
                  <p className="font-semibold text-lg text-gray-700 dark:text-yellow-200">{joke2.setup}</p>
                  <p className="mt-2 text-blue-700 dark:text-blue-300 text-lg">Cevap: {joke2.delivery}</p>
                </>
              )}
              <div className="mt-3 text-xs text-gray-500 dark:text-gray-400">Kategori: {joke2.category}</div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default JokeFetcher;
