"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

interface Collection {
  id: string;
  name: string;
  createdAt: string;
  testimonials: Testimonial[];
}

interface Testimonial {
  id: string;
  name: string;
  role?: string;
  company?: string;
  text: string;
  rating: number;
  createdAt: string;
}

export default function Dashboard() {
  const [collections, setCollections] = useState<Collection[]>([]);
  const [showNewForm, setShowNewForm] = useState(false);
  const [newName, setNewName] = useState("");
  const router = useRouter();

  useEffect(() => {
    const user = localStorage.getItem("proofpile_user");
    if (!user) {
      router.push("/login");
      return;
    }

    const saved = localStorage.getItem("proofpile_collections");
    if (saved) {
      setCollections(JSON.parse(saved));
    }
  }, [router]);

  const createCollection = () => {
    if (!newName.trim()) return;

    const newCollection: Collection = {
      id: crypto.randomUUID(),
      name: newName,
      createdAt: new Date().toISOString(),
      testimonials: [],
    };

    const updated = [...collections, newCollection];
    setCollections(updated);
    localStorage.setItem("proofpile_collections", JSON.stringify(updated));
    setNewName("");
    setShowNewForm(false);
  };

  const deleteCollection = (id: string) => {
    if (!confirm("Delete this collection?")) return;
    const updated = collections.filter((c) => c.id !== id);
    setCollections(updated);
    localStorage.setItem("proofpile_collections", JSON.stringify(updated));
  };

  const totalTestimonials = collections.reduce(
    (sum, c) => sum + c.testimonials.length,
    0
  );

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b">
        <div className="container mx-auto px-4 py-4 flex justify-between items-center">
          <Link href="/" className="text-xl font-bold text-indigo-600">
            ✦ ProofPile
          </Link>
          <button
            onClick={() => {
              localStorage.removeItem("proofpile_user");
              router.push("/");
            }}
            className="text-gray-600 hover:text-gray-900"
          >
            Logout
          </button>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-2xl font-bold">Dashboard</h1>
            <p className="text-gray-600">
              {totalTestimonials} testimonial{totalTestimonials !== 1 ? "s" : ""}{" "}
              collected
            </p>
          </div>
          <button
            onClick={() => setShowNewForm(true)}
            className="bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700"
          >
            + New Collection
          </button>
        </div>

        {/* New Collection Form */}
        {showNewForm && (
          <div className="bg-white p-6 rounded-xl shadow-sm mb-6">
            <h3 className="font-semibold mb-4">Create new collection</h3>
            <div className="flex gap-4">
              <input
                type="text"
                value={newName}
                onChange={(e) => setNewName(e.target.value)}
                placeholder="e.g., My Product Testimonials"
                className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500"
              />
              <button
                onClick={createCollection}
                className="bg-indigo-600 text-white px-6 py-2 rounded-lg hover:bg-indigo-700"
              >
                Create
              </button>
              <button
                onClick={() => setShowNewForm(false)}
                className="text-gray-600 px-4 py-2"
              >
                Cancel
              </button>
            </div>
          </div>
        )}

        {/* Collections Grid */}
        {collections.length === 0 ? (
          <div className="bg-white p-12 rounded-xl shadow-sm text-center">
            <p className="text-gray-500 mb-4">No collections yet</p>
            <button
              onClick={() => setShowNewForm(true)}
              className="text-indigo-600 hover:underline"
            >
              Create your first collection
            </button>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {collections.map((collection) => (
              <div
                key={collection.id}
                className="bg-white p-6 rounded-xl shadow-sm"
              >
                <div className="flex justify-between items-start mb-4">
                  <h3 className="font-semibold text-lg">{collection.name}</h3>
                  <button
                    onClick={() => deleteCollection(collection.id)}
                    className="text-red-500 text-sm hover:underline"
                  >
                    Delete
                  </button>
                </div>
                <p className="text-gray-600 text-sm mb-4">
                  {collection.testimonials.length} testimonial
                  {collection.testimonials.length !== 1 ? "s" : ""}
                </p>
                <div className="space-y-2">
                  <Link
                    href={`/collect/${collection.id}`}
                    className="block text-center bg-gray-100 text-gray-700 px-4 py-2 rounded-lg hover:bg-gray-200 text-sm"
                  >
                    View Form Link
                  </Link>
                  <Link
                    href={`/dashboard/${collection.id}`}
                    className="block text-center bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 text-sm"
                  >
                    Manage Testimonials
                  </Link>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}
