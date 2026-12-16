'use client'

import classNames from 'classnames';
import React, { useState } from 'react';

type StatusState = {
	type: 'success' | 'error';
	message: string;
} | null;

type FieldErrors = {
	name?: string;
	email?: string;
	message?: string;
};

const PROJECT_TYPES = [
	'Website',
	'UX/UI & Protótipo',
	'Identidade Visual',
	'Outro',
];

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const ContactForm = () => {
	const [formData, setFormData] = useState({ name: '', email: '', message: '' });
	const [projectType, setProjectType] = useState<string>('');
	const [errors, setErrors] = useState<FieldErrors>({});
	const [isLoading, setIsLoading] = useState(false);
	const [status, setStatus] = useState<StatusState>(null);

	const validate = (): FieldErrors => {
		const nextErrors: FieldErrors = {};
		if (!formData.name.trim()) {
			nextErrors.name = 'Informe seu nome.';
		}
		const trimmedEmail = formData.email.trim();
		if (!trimmedEmail) {
			nextErrors.email = 'Informe seu email.';
		} else if (!EMAIL_REGEX.test(trimmedEmail)) {
			nextErrors.email = 'Informe um endereço de email válido.';
		}
		if (!formData.message.trim()) {
			nextErrors.message = 'Conte brevemente sobre o seu projeto.';
		}
		return nextErrors;
	};

	const handleSubmit = async (e: React.FormEvent) => {
		e.preventDefault();
		setStatus(null);

		const validationErrors = validate();
		if (Object.keys(validationErrors).length > 0) {
			setErrors(validationErrors);
			return;
		}

		setErrors({});
		setIsLoading(true);
		try {
			const response = await fetch(`/contact`, {
				method: 'POST',
				headers: { 'Content-Type': 'application/json' },
				body: JSON.stringify({
					name: formData.name.trim(),
					email: formData.email.trim(),
					message: formData.message.trim(),
					projectType: projectType || undefined,
				}),
			});

			if (response.ok) {
				setStatus({
					type: 'success',
					message: 'Mensagem enviada com sucesso! Responderemos em até 24h úteis.',
				});
				setFormData({ name: '', email: '', message: '' });
				setProjectType('');
			} else {
				const errorData = await response.json().catch(() => ({}));
				throw new Error(errorData.message || `Não foi possível enviar sua mensagem (${response.status}).`);
			}
		} catch (error) {
			const message =
				error instanceof Error && error.message
					? error.message
					: 'Não foi possível enviar sua mensagem agora.';
			setStatus({ type: 'error', message });
		} finally {
			setIsLoading(false);
		}
	};

	const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
		const { name, value } = e.target;
		setFormData((prev) => ({ ...prev, [name]: value }));
		if (errors[name as keyof FieldErrors]) {
			setErrors((prev) => ({ ...prev, [name]: undefined }));
		}
	};

	return (
		<form
			noValidate
			onSubmit={handleSubmit}
			className="w-full rounded-2xl border border-border bg-white p-6 sm:p-8 text-neutral-dark-3 shadow-sm"
		>
			{status && (
				<div
					role={status.type === 'error' ? 'alert' : 'status'}
					aria-live="polite"
					className={`mb-6 rounded-lg border px-4 py-3 text-sm font-medium ${
						status.type === 'success'
							? 'border-emerald-300 bg-emerald-50 text-emerald-900'
							: 'border-red-300 bg-red-50 text-red-900'
					}`}
				>
					<p>{status.message}</p>
					{status.type === 'error' && (
						<p className="mt-1 font-normal">
							Se preferir, escreva diretamente para{' '}
							<a href="mailto:contato@plato.dev.br" className="font-semibold underline">
								contato@plato.dev.br
							</a>.
						</p>
					)}
				</div>
			)}

			<div className="mb-6">
				<span className="block mb-2.5 text-sm font-semibold text-neutral-dark-3">
					Tipo de projeto <span className="font-normal text-neutral-dark-1/75">(opcional)</span>
				</span>
				<div className="flex flex-wrap gap-2">
					{PROJECT_TYPES.map((option) => {
						const isSelected = projectType === option;
						return (
							<button
								key={option}
								type="button"
								aria-pressed={isSelected}
								onClick={() => setProjectType(isSelected ? '' : option)}
								className={classNames(
									"inline-flex min-h-[44px] items-center rounded-full border px-4 py-2 text-xs sm:text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2",
									{
										"border-primary bg-primary text-white": isSelected,
										"border-border bg-neutral-light-1 text-neutral-dark-2 hover:border-primary/40": !isSelected,
									}
								)}
							>
								{option}
							</button>
						);
					})}
				</div>
			</div>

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
					aria-invalid={Boolean(errors.name)}
					aria-describedby={errors.name ? 'name-error' : undefined}
					className={classNames(
						"w-full min-h-[44px] px-3.5 py-2 border rounded-md bg-white text-neutral-dark-3 placeholder:text-neutral-dark-1/85 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:border-primary",
						errors.name ? "border-red-600" : "border-border"
					)}
				/>
				{errors.name && (
					<p id="name-error" className="mt-1.5 text-xs font-medium text-red-700">
						{errors.name}
					</p>
				)}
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
					aria-invalid={Boolean(errors.email)}
					aria-describedby={errors.email ? 'email-error' : undefined}
					className={classNames(
						"w-full min-h-[44px] px-3.5 py-2 border rounded-md bg-white text-neutral-dark-3 placeholder:text-neutral-dark-1/85 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:border-primary",
						errors.email ? "border-red-600" : "border-border"
					)}
				/>
				{errors.email && (
					<p id="email-error" className="mt-1.5 text-xs font-medium text-red-700">
						{errors.email}
					</p>
				)}
			</div>

			<div className="mb-6">
				<label htmlFor="message" className="block mb-2 text-sm font-semibold text-neutral-dark-3">
					Mensagem <span aria-hidden="true" className="text-red-600">*</span>
				</label>
				<textarea
					id="message"
					name="message"
					value={formData.message}
					onChange={handleChange}
					placeholder="Conte sobre o objetivo, prazos ou referências do seu projeto"
					required
					rows={4}
					aria-invalid={Boolean(errors.message)}
					aria-describedby={errors.message ? 'message-error' : undefined}
					className={classNames(
						"w-full px-3.5 py-2.5 border rounded-md bg-white text-neutral-dark-3 placeholder:text-neutral-dark-1/85 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:border-primary",
						errors.message ? "border-red-600" : "border-border"
					)}
				/>
				{errors.message && (
					<p id="message-error" className="mt-1.5 text-xs font-medium text-red-700">
						{errors.message}
					</p>
				)}
			</div>

			<div className="flex items-center justify-end">
				<button
					type="submit"
					disabled={isLoading}
					className="inline-flex items-center justify-center min-h-[44px] w-full sm:w-auto px-7 py-2.5 font-semibold text-white transition-colors duration-200 rounded-full shadow-sm bg-primary hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 disabled:opacity-60"
				>
					{isLoading ? 'Enviando...' : 'Enviar mensagem'}
				</button>
			</div>
		</form>
	);
};

export default ContactForm;
