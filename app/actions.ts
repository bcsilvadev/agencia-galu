'use server';

import { createClient } from '@/utils/supabase/server';
import { revalidatePath } from 'next/cache';

export async function submitMessage(formData: FormData) {
    const supabase = await createClient();

    const name = formData.get('name') as string;
    const email = formData.get('email') as string;
    const subject = formData.get('subject') as string;
    const message = formData.get('message') as string;

    if (!name || !email || !message) {
        return { error: 'Por favor, preencha todos os campos obrigatórios.' };
    }

    const content = subject ? `Assunto: ${subject}\n\n${message}` : message;

    const { error } = await supabase.from('messages').insert({
        name,
        email,
        content,
        is_read: false,
    });

    if (error) {
        console.error('Error submitting message:', error);
        return { error: 'Ocorreu um erro ao enviar sua mensagem. Tente novamente.' };
    }

    revalidatePath('/admin/inbox'); // Revalidate admin inbox if needed
    return { success: 'Mensagem enviada com sucesso!' };
}
