"use client";
import { useEffect, useState } from "react";

export default function Home() {
  const [notes, setNotes] = useState([]);
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [editingId, setEditingId] = useState(null);

  const fetchNotes = async () => {
    const res = await fetch("/api/notes");
    setNotes(await res.json());
  };

  const addNote = async () => {
  if (editingId) {
    await fetch("/api/notes", {
      method: "PUT",
      body: JSON.stringify({
        id: editingId,
        title,
        content,
      }),
    });
    setEditingId(null);
  } else {
    await fetch("/api/notes", {
      method: "POST",
      body: JSON.stringify({ title, content }),
    });
  }

  setTitle("");
  setContent("");
  fetchNotes();
 };


  const deleteNote = async (id) => {
    await fetch("/api/notes", {
      method: "DELETE",
      body: JSON.stringify({ id }),
    });
    fetchNotes();
  };

  useEffect(() => {
    fetchNotes();
  }, []);

  return (
    <main className="min-h-screen bg-slate-900 p-6 text-white">
      <div className="max-w-xl mx-auto">
        <h1 className="text-3xl font-bold mb-4">Notes App</h1>

        <input
          className="w-full p-2 mb-2 border"
          placeholder="Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        <textarea
          className="w-full p-2 mb-2 rounded bg-slate-700 text-white placeholder-gray-300"
          placeholder="Content"
          value={content}
          onChange={(e) => setContent(e.target.value)}
        />
        <button
          onClick={addNote}
          className="bg-blue-600 text-white px-4 py-2 rounded"
        >
          Add Note
        </button>

        <div className="mt-6">
            {notes.map((note) => (
  <div
    key={note._id}
    className="bg-slate-800 p-4 mb-3 rounded-xl">
    <h2 className="font-bold">{note.title}</h2>
    <p>{note.content}</p>

    <div className="flex gap-4 mt-2">
      <button
        onClick={() => {
          setTitle(note.title);
          setContent(note.content);
          setEditingId(note._id);
        }}
        className="text-yellow-400 text-sm"
      >
        Edit
      </button>

      <button
        onClick={() => deleteNote(note._id)}
        className="text-red-400 text-sm"
      >
        Delete
      </button>
    </div>
  </div>
     ))}
        </div>
      </div>
    </main>
  );
}
