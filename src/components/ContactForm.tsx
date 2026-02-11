"use client";

import { FormEvent, useState } from "react";

type Errors = {
  name?: string;
  phone?: string;
  message?: string;
};

export function ContactForm() {
  const [errors, setErrors] = useState<Errors>({});
  const [success, setSuccess] = useState(false);
  const [form, setForm] = useState({ name: "", phone: "", message: "" });

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const nextErrors: Errors = {};

    if (form.name.trim().length < 2) {
      nextErrors.name = "Introdu un nume valid.";
    }

    if (!/^\+?\d{9,15}$/.test(form.phone.replace(/\s+/g, ""))) {
      nextErrors.phone = "Introdu un număr de telefon valid.";
    }

    if (form.message.trim().length < 10) {
      nextErrors.message = "Mesajul trebuie să aibă minimum 10 caractere.";
    }

    setErrors(nextErrors);

    if (Object.keys(nextErrors).length === 0) {
      setSuccess(true);
      setForm({ name: "", phone: "", message: "" });
    }
  };

  return (
    <form onSubmit={handleSubmit} className="card space-y-4">
      <div>
        <label htmlFor="name" className="mb-2 block text-sm font-medium text-brand-900">
          Nume
        </label>
        <input
          id="name"
          className="input"
          value={form.name}
          onChange={(event) => setForm((prev) => ({ ...prev, name: event.target.value }))}
          placeholder="Numele tău"
        />
        {errors.name ? <p className="mt-1 text-xs text-red-600">{errors.name}</p> : null}
      </div>

      <div>
        <label htmlFor="phone" className="mb-2 block text-sm font-medium text-brand-900">
          Telefon
        </label>
        <input
          id="phone"
          className="input"
          value={form.phone}
          onChange={(event) => setForm((prev) => ({ ...prev, phone: event.target.value }))}
          placeholder="07xxxxxxxx"
        />
        {errors.phone ? <p className="mt-1 text-xs text-red-600">{errors.phone}</p> : null}
      </div>

      <div>
        <label htmlFor="message" className="mb-2 block text-sm font-medium text-brand-900">
          Mesaj
        </label>
        <textarea
          id="message"
          className="input min-h-28"
          value={form.message}
          onChange={(event) => setForm((prev) => ({ ...prev, message: event.target.value }))}
          placeholder="Spune-ne câteva detalii despre lucrare"
        />
        {errors.message ? <p className="mt-1 text-xs text-red-600">{errors.message}</p> : null}
      </div>

      <button type="submit" className="btn-primary w-full">
        Trimite cererea
      </button>

      {success ? (
        <p className="rounded-xl bg-green-50 px-3 py-2 text-sm font-medium text-green-700">Cererea a fost trimisă</p>
      ) : null}
    </form>
  );
}
