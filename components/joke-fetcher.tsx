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
    <div className="max-w-xl mx-auto p-6 bg-white dark:bg-gray-900 rounded-lg shadow-lg">
      <div className="flex flex-col gap-4">
        <div className="flex flex-col md:flex-row gap-4">
          <div className="flex-1">
            <label className="block mb-1 text-sm font-medium dark:text-white">Kategori 1</label>
            <select
              className="w-full p-2 rounded border dark:bg-gray-800 dark:text-white"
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
            <label className="block mb-1 text-sm font-medium dark:text-white">Kategori 2</label>
            <select
              className="w-full p-2 rounded border dark:bg-gray-800 dark:text-white"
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
          className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
          onClick={fetchJokes}
          disabled={loading}
        >
          {loading ? 'Yükleniyor...' : 'Şakaları Getir'}
        </button>
        {error && <div className="text-red-500">{error}</div>}
        <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-6">
          {joke1 && (
            <div className="bg-gray-100 dark:bg-gray-800 p-4 rounded shadow">
              <div className="text-base font-bold mb-2">Şaka 1</div>
              {joke1.type === 'single' ? (
                <p>{joke1.joke}</p>
              ) : (
                <>
                  <p className="font-semibold">{joke1.setup}</p>
                  <p className="mt-2">Cevap: {joke1.delivery}</p>
                </>
              )}
              <div className="mt-2 text-xs text-gray-500">Kategori: {joke1.category}</div>
            </div>
          )}
          {joke2 && (
            <div className="bg-gray-100 dark:bg-gray-800 p-4 rounded shadow">
              <div className="text-base font-bold mb-2">Şaka 2</div>
              {joke2.type === 'single' ? (
                <p>{joke2.joke}</p>
              ) : (
                <>
                  <p className="font-semibold">{joke2.setup}</p>
                  <p className="mt-2">Cevap: {joke2.delivery}</p>
                </>
              )}
              <div className="mt-2 text-xs text-gray-500">Kategori: {joke2.category}</div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default JokeFetcher;
