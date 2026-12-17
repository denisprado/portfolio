import nodemailer from "nodemailer";
import { NextRequest, NextResponse } from "next/server";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(req: NextRequest) {
	try {
		const body = (await req.json()) as {
			name?: string;
			email?: string;
			message?: string;
			projectType?: string;
			website?: string;
		};

		if (body.website?.trim()) {
			return NextResponse.json(
				{ message: "Formulário enviado com sucesso" },
				{ status: 200 }
			);
		}

		const name = body.name?.trim();
		const email = body.email?.trim();
		const message = body.message?.trim();
		const projectType = body.projectType?.trim();

		if (!name || !email || !message) {
			return NextResponse.json(
				{ message: "Nome, email e mensagem são obrigatórios." },
				{ status: 400 }
			);
		}

		if (name.length > 120) {
			return NextResponse.json(
				{ message: "O nome deve ter no máximo 120 caracteres." },
				{ status: 400 }
			);
		}

		if (email.length > 200 || !EMAIL_REGEX.test(email)) {
			return NextResponse.json(
				{ message: "Informe um endereço de email válido." },
				{ status: 400 }
			);
		}

		if (message.length > 4000) {
			return NextResponse.json(
				{ message: "A mensagem deve ter no máximo 4000 caracteres." },
				{ status: 400 }
			);
		}

		if (projectType && projectType.length > 80) {
			return NextResponse.json(
				{ message: "Tipo de projeto inválido." },
				{ status: 400 }
			);
		}

		const smtpHost = process.env.SMTP_HOST;
		const smtpUser = process.env.SMTP_USER;
		const smtpPass = process.env.SMTP_PASS;

		if (!smtpHost || !smtpUser || !smtpPass) {
			return NextResponse.json(
				{ message: "Configuração de email indisponível." },
				{ status: 500 }
			);
		}

		const transporter = nodemailer.createTransport({
			host: smtpHost,
			port: 587,
			secure: false,
			auth: {
				user: smtpUser,
				pass: smtpPass,
			},
		});

		const textLines = [
			`Nome: ${name}`,
			`Email: ${email}`,
			...(projectType ? [`Tipo de projeto: ${projectType}`] : []),
			`Mensagem: ${message}`,
		];

		await transporter.sendMail({
			from: smtpUser,
			to: "contato@plato.dev.br",
			subject: "[PLATO.DEV.BR] Novo formulário de contato",
			text: textLines.join("\n"),
		});

		return NextResponse.json(
			{ message: "Formulário enviado com sucesso" },
			{ status: 200 }
		);
	} catch (error) {
		console.error("Erro ao processar formulário:", error);
		return NextResponse.json(
			{
				message: "Não foi possível enviar sua mensagem no momento. Tente novamente em instantes.",
			},
			{ status: 500 }
		);
	}
}
