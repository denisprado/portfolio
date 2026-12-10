'use client'

import React, { useState } from 'react';

type StatusState = {
	type: 'success' | 'error';
	message: string;
} | null;

const ContactForm = () => {
	const [formData, setFormData] = useState({ name: '', email: '', message: '' });
	const [isLoading, setIsLoading] = useState(false);
	const [status, setStatus] = useState<StatusState>(null);

	const handleSubmit = async (e: React.FormEvent) => {
		e.preventDefault();
		setIsLoading(true);
		setStatus(null);
		try {
			const response = await fetch(`/contact`, {
				method: 'POST',
				headers: { 'Content-Type': 'application/json' },
				body: JSON.stringify(formData),
			});

			if (response.ok) {
				setStatus({
					type: 'success',
					message: 'Mensagem enviada com sucesso! Entraremos em contato em breve.',
				});
				setFormData({ name: '', email: '', message: '' });
			} else {
				const errorData = await response.json().catch(() => ({}));
				throw new Error(errorData.message || `Não foi possível enviar sua mensagem (${response.status}).`);
			}
		} catch (error) {
			const message =
				error instanceof Error && error.message
					? error.message
					: 'Não foi possível enviar sua mensagem. Verifique os campos e tente novamente.';
			setStatus({ type: 'error', message });
		} finally {
			setIsLoading(false);
		}
	};

	const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
		setFormData({ ...formData, [e.target.name]: e.target.value });
	};

	return (
		<form
			onSubmit={handleSubmit}
			className="relative z-10 w-full max-w-md p-6 sm:p-8 mx-auto rounded-xl bg-white/95 text-neutral-dark-3 shadow-xl backdrop-blur-md"
		>
			{status && (
				<div
					role={status.type === 'error' ? 'alert' : 'status'}
					aria-live="polite"
					className={`mb-5 rounded-lg border px-4 py-3 text-sm font-medium ${
						status.type === 'success'
							? 'border-emerald-300 bg-emerald-50 text-emerald-900'
							: 'border-red-300 bg-red-50 text-red-900'
					}`}
				>
					{status.message}
				</div>
			)}

			<div className="mb-4">
				<label htmlFor="name" className="block mb-2 text-sm font-semibold text-neutral-dark-3">
					Nome <span aria-hidden="true" className="text-red-600">*</span>
				</label>
				<input
					type="text"
					id="name"
					name="name"
					autoComplete="name"
					value={formData.name}
					onChange={handleChange}
					placeholder="Seu nome"
					required
					className="w-full min-h-[44px] px-3 py-2 border border-border rounded-md bg-white text-neutral-dark-3 placeholder:text-neutral-dark-1/85 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:border-primary"
				/>
			</div>
			<div className="mb-4">
				<label htmlFor="email" className="block mb-2 text-sm font-semibold text-neutral-dark-3">
					Email <span aria-hidden="true" className="text-red-600">*</span>
				</label>
				<input
					type="email"
					id="email"
					name="email"
					autoComplete="email"
					value={formData.email}
					onChange={handleChange}
					placeholder="seu@email.com"
					required
					className="w-full min-h-[44px] px-3 py-2 border border-border rounded-md bg-white text-neutral-dark-3 placeholder:text-neutral-dark-1/85 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:border-primary"
				/>
			</div>
			<div className="mb-5">
				<label htmlFor="message" className="block mb-2 text-sm font-semibold text-neutral-dark-3">
					Mensagem <span aria-hidden="true" className="text-red-600">*</span>
				</label>
				<textarea
					id="message"
					name="message"
					value={formData.message}
					onChange={handleChange}
					placeholder="Conte sobre seu projeto"
					required
					rows={4}
					className="w-full px-3 py-2 border border-border rounded-md bg-white text-neutral-dark-3 placeholder:text-neutral-dark-1/85 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:border-primary"
				/>
			</div>
			<div className="flex items-center justify-end">
				<button
					type="submit"
					disabled={isLoading}
					className="inline-flex items-center justify-center min-h-[44px] w-full sm:w-auto px-6 py-2.5 font-semibold text-white transition-colors duration-200 rounded-lg shadow-sm bg-primary hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 disabled:opacity-60"
				>
					{isLoading ? 'Enviando...' : 'Enviar'}
				</button>
			</div>
		</form>
	);
};

export default ContactForm;
