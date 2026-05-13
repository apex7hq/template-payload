'use server';

import { sendMail } from './mail';

export interface ContactFormData {
    name: string;
    email: string;
    message: string;
    service?: string;
}

export interface ContactState {
    status: 'idle' | 'success' | 'error';
    errorMessage: string;
    fields?: ContactFormData;
}
export async function submitContactForm(prevState: ContactState, data: FormData): Promise<ContactState> {
    const formData = {
        name: data.get('name') as string,
        email: data.get('email') as string,
        message: data.get('message') as string,
        service: data.get('service') as string,
    };

    if (!formData.name || !formData.email || !formData.message) {
        return { status: 'error', errorMessage: 'Missing required fields', fields: formData };
    }

    const { name, email, message, service } = formData;

    const subject = `New Contact Form Submission from ${name}`;
    const html = `
        <h1>New Contact Request</h1>
        <p><strong>Name:</strong> ${name}</p>
        <p><strong>Email:</strong> ${email}</p>
        ${service ? `<p><strong>Service Interest:</strong> ${service}</p>` : ''}
        <p><strong>Message:</strong></p>
        <p>${message.replace(/\n/g, '<br>')}</p>
    `;

    // Send to admin email (assuming configured in env)
    const adminEmail = process.env.ADMIN_EMAIL || process.env.SMTP_FROM || 'admin@example.com';

    const result = await sendMail(adminEmail, subject, html);
    if (result.error) {
        return { status: 'error', errorMessage: "Something went wrong, please try again later.", fields: formData };
    }
    return { status: 'success', errorMessage: '', fields: formData };
}
