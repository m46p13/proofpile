"use client";

import { useState, useEffect, use } from "react";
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

export default function CollectionDetail({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const [collection, setCollection] = useState<Collection | null>(null);
  const [copied, setCopied] = useState<string | null>(null);
  const router = useRouter();

  useEffect(() => {
    const user = localStorage.getItem("proofpile_user");
    if (!user) {
      router.push("/login");
      return;
    }

    const saved = localStorage.getItem("proofpile_collections");
    if (saved) {
      const collections: Collection[] = JSON.parse(saved);
      const found = collections.find((c) => c.id === id);
      setCollection(found || null);
    }
  }, [id, router]);

  const deleteTestimonial = (testimonialId: string) => {
    if (!collection || !confirm("Delete this testimonial?")) return;

    const updated = {
      ...collection,
      testimonials: collection.testimonials.filter((t) => t.id !== testimonialId),
    };

    const saved = localStorage.getItem("proofpile_collections");
    if (saved) {
      const collections: Collection[] = JSON.parse(saved);
      const newCollections = collections.map((c) =>
        c.id === id ? updated : c
      );
      localStorage.setItem("proofpile_collections", JSON.stringify(newCollections));
      setCollection(updated);
    }
  };

  const copyToClipboard = (text: string, type: string) => {
    navigator.clipboard.writeText(text);
    setCopied(type);
    setTimeout(() => setCopied(null), 2000);
  };

  const formUrl = typeof window !== "undefined" 
    ? `${window.location.origin}/collect/${id}` 
    : "";
  
  const embedCode = `<script src="${typeof window !== "undefined" ? window.location.origin : ""}/embed.js" data-collection="${id}"></script>
<div id="proofpile-widget"></div>`;

  if (!collection) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <p>Loading...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white border-b">
        <div className="container mx-auto px-4 py-4 flex justify-between items-center">
          <div className="flex items-center gap-4">
            <Link href="/dashboard" className="text-gray-600 hover:text-gray-900">
              ← Back
            </Link>
            <span className="text-xl font-bold text-indigo-600">✦ ProofPile</span>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8">
        <h1 className="text-2xl font-bold mb-2">{collection.name}</h1>
        <p className="text-gray-600 mb-8">
          {collection.testimonials.length} testimonial
          {collection.testimonials.length !== 1 ? "s" : ""}
        </p>

        {/* Share Links */}
        <div className="bg-white p-6 rounded-xl shadow-sm mb-8">
          <h2 className="font-semibold mb-4">Share & Embed</h2>
          
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Collection Form URL
              </label>
              <div className="flex gap-2">
                <input
                  type="text"
                  readOnly
                  value={formUrl}
                  className="flex-1 px-4 py-2 bg-gray-50 border border-gray-300 rounded-lg text-sm"
                />
                <button
                  onClick={() => copyToClipboard(formUrl, "url")}
                  className="bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 text-sm"
                >
                  {copied === "url" ? "Copied!" : "Copy"}
                </button>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Embed Code
              </label>
              <div className="flex gap-2">
                <textarea
                  readOnly
                  value={embedCode}
                  rows={3}
                  className="flex-1 px-4 py-2 bg-gray-50 border border-gray-300 rounded-lg text-sm font-mono"
                />
                <button
                  onClick={() => copyToClipboard(embedCode, "embed")}
                  className="bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 text-sm"
                >
                  {copied === "embed" ? "Copied!" : "Copy"}
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Testimonials */}
        <h2 className="font-semibold text-lg mb-4">Testimonials</h2>
        
        {collection.testimonials.length === 0 ? (
          <div className="bg-white p-12 rounded-xl shadow-sm text-center">
            <p className="text-gray-500 mb-4">No testimonials yet</p>
            <p className="text-sm text-gray-400">
              Share your collection link to start collecting testimonials
            </p>
          </div>
        ) : (
          <div className="space-y-4">
            {collection.testimonials.map((testimonial) => (
              <div
                key={testimonial.id}
                className="bg-white p-6 rounded-xl shadow-sm"
              >
                <div className="flex justify-between items-start">
                  <div>
                    <div className="flex items-center gap-2 mb-2">
                      <span className="font-semibold">{testimonial.name}</span>
                      {testimonial.role && (
                        <span className="text-gray-500 text-sm">
                          {testimonial.role}
                          {testimonial.company && ` at ${testimonial.company}`}
                        </span>
                      )}
                    </div>
                    <div className="flex gap-1 mb-3">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <span
                          key={star}
                          className={
                            star <= testimonial.rating
                              ? "text-yellow-400"
                              : "text-gray-300"
                          }
                        >
                          ★
                        </span>
                      ))}
                    </div>
                    <p className="text-gray-700">{testimonial.text}</p>
                  </div>
                  <button
                    onClick={() => deleteTestimonial(testimonial.id)}
                    className="text-red-500 text-sm hover:underline"
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}
