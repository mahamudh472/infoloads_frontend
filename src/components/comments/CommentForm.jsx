'use client';

import { useState } from 'react';
import { Mail } from 'lucide-react';

const initialForm = {
  name: '',
  email: '',
  message: ''
};

export default function CommentForm({ postSlug, onAddComment }) {
  const [form, setForm] = useState(initialForm);
  const [status, setStatus] = useState('');

  function handleChange(event) {
    const { name, value } = event.target;
    setForm((currentForm) => ({ ...currentForm, [name]: value }));
  }

  function handleSubmit(event) {
    event.preventDefault();
    onAddComment(postSlug, form);
    setForm(initialForm);
    setStatus('Your comment has been added.');
  }

  return (
    <form className="grid gap-5 rounded-lg border border-stone-300 bg-stone-50 p-6 max-sm:p-5" onSubmit={handleSubmit}>
      <div className="grid gap-5 md:grid-cols-2">
        <label className="grid gap-2 text-sm font-extrabold text-neutral-900">
          Name
          <input
            className="w-full rounded-lg border border-stone-300 bg-white px-3.5 py-3 font-normal text-neutral-800 outline-none focus:border-teal-800 focus:ring-4 focus:ring-teal-800/15"
            name="name"
            value={form.name}
            onChange={handleChange}
            required
            placeholder="Your name"
          />
        </label>
        <label className="grid gap-2 text-sm font-extrabold text-neutral-900">
          Email
          <span className="relative flex items-center">
            <Mail className="absolute left-3 text-neutral-500" size={16} aria-hidden="true" />
            <input
              className="w-full rounded-lg border border-stone-300 bg-white px-3.5 py-3 pl-9 font-normal text-neutral-800 outline-none focus:border-teal-800 focus:ring-4 focus:ring-teal-800/15"
              name="email"
              type="email"
              value={form.email}
              onChange={handleChange}
              required
              placeholder="you@example.com"
            />
          </span>
        </label>
      </div>
      <label className="grid gap-2 text-sm font-extrabold text-neutral-900">
        Comment
        <textarea
          className="w-full rounded-lg border border-stone-300 bg-white px-3.5 py-3 font-normal text-neutral-800 outline-none focus:border-teal-800 focus:ring-4 focus:ring-teal-800/15"
          name="message"
          value={form.message}
          onChange={handleChange}
          required
          rows="5"
          placeholder="Write your thoughts"
        />
      </label>
      <button
        className="min-h-11 justify-self-start rounded-lg bg-teal-800 px-5 font-extrabold text-white transition hover:bg-teal-900"
        type="submit"
      >
        Post comment
      </button>
      {status ? <p className="text-neutral-500">{status}</p> : null}
    </form>
  );
}
