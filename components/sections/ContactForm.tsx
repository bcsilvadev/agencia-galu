
'use client';
import React from 'react';
import { Button } from '../ui/Button';
import { Input } from '../ui/Input';
import { Card } from '../ui/Card';

import { submitMessage } from '@/app/actions';
import { useState } from 'react';

export function ContactForm() {
    const [loading, setLoading] = useState(false);
    const [status, setStatus] = useState<{ success?: string; error?: string } | null>(null);

    async function handleSubmit(formData: FormData) {
        setLoading(true);
        setStatus(null);

        try {
            const result = await submitMessage(formData);
            if (result.error) {
                setStatus({ error: result.error });
            } else {
                setStatus({ success: result.success });
                // Optional: Reset form here if accessing via ref,/ or just let user see success
                // formRef.current?.reset(); 
            }
        } catch (e) {
            setStatus({ error: 'Erro inesperado. Tente novamente.' });
        } finally {
            setLoading(false);
        }
    }

    return (
        <section id="contact" className="py-24 bg-black relative overflow-hidden">
            <div className="absolute top-0 right-0 w-1/3 h-full bg-neon/5 blur-[100px]" />

            <div className="container mx-auto px-4 relative z-10">
                <div className="grid lg:grid-cols-2 gap-16 items-center">
                    <div>
                        <h2 className="font-display text-5xl md:text-7xl uppercase text-white leading-tight">
                            Curtiu? <br />
                            Vamos <span className="text-neon">Impactar</span><br />
                            Juntos
                        </h2>
                        <p className="mt-6 text-gray-400 text-lg max-w-md">
                            Entre em contato e descubra como podemos elevar o nível da sua marca com estratégias ousadas.
                        </p>
                    </div>

                    <Card className="bg-zinc-900/50 backdrop-blur-md border-white/10 p-8 md:p-12">
                        <form action={handleSubmit} className="space-y-6">
                            <div className="grid md:grid-cols-2 gap-6">
                                <Input name="name" placeholder="Seu Nome" required disabled={loading} />
                                <Input name="email" placeholder="Seu Email" type="email" required disabled={loading} />
                            </div>
                            <Input name="subject" placeholder="Assunto" disabled={loading} />
                            <div className="space-y-2">
                                <textarea
                                    name="message"
                                    className="w-full bg-card border border-white/10 text-white p-4 font-sans focus:border-neon focus:outline-none focus:ring-1 focus:ring-neon transition-all min-h-[150px] placeholder:text-gray-600"
                                    placeholder="Sua Mensagem"
                                    required
                                    disabled={loading}
                                />
                            </div>

                            {status?.error && (
                                <p className="text-red-500 text-sm">{status.error}</p>
                            )}
                            {status?.success && (
                                <p className="text-neon text-sm">{status.success}</p>
                            )}

                            <Button className="w-full text-lg" size="lg" disabled={loading}>
                                {loading ? 'Enviando...' : 'Enviar Mensagem'}
                            </Button>
                        </form>
                    </Card>
                </div>
            </div>
        </section>
    );
}
