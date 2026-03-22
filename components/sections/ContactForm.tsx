'use client';
import React, { useState } from 'react';
import { Phone, Mail, Home, Clock } from 'lucide-react';
import { submitMessage } from '@/app/actions';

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
            }
        } catch (e) {
            setStatus({ error: 'Erro inesperado. Tente novamente.' });
        } finally {
            setLoading(false);
        }
    }

    const inputClasses = "w-full bg-white text-black px-6 py-4 rounded-full font-sans italic font-bold placeholder:text-black placeholder:italic placeholder:font-bold focus:outline-none focus:ring-2 focus:ring-black transition-all";
    const textareaClasses = "w-full bg-white text-black px-6 py-4 rounded-3xl font-sans italic font-bold placeholder:text-black placeholder:italic placeholder:font-bold focus:outline-none focus:ring-2 focus:ring-black transition-all min-h-[160px] resize-none";

    return (
        <section id="contact" className="pt-24 bg-neon relative overflow-hidden text-black">
            <div className="absolute top-0 left-0 w-full h-[40px] md:h-[60px] pointer-events-none">
                <svg viewBox="0 0 200 40" fill="currentColor" className="text-background w-full h-full" preserveAspectRatio="none">
                    <polygon points="0,0 200,0 100,40" />
                </svg>
            </div>

            <div className="container mx-auto px-4 relative z-10 pt-8">
                <h2 className="font-display text-5xl md:text-5xl uppercase text-slate-800 leading-tight text-center mb-16 italic font-bold">
                    Preencha o formulário <span className="font-light">e tire suas dúvidas!</span>
                </h2>

                <div className="grid lg:grid-cols-2 gap-12 lg:gap-24">
                    {/* Left Column: Info & Map */}
                    <div className="flex flex-col gap-10">
                        <div className="grid sm:grid-cols-2 gap-8">
                            {/* Info Item 1 */}
                            <div className="flex items-start gap-4">
                                <div className="bg-white rounded-full p-3 flex-shrink-0 shadow-sm mt-1">
                                    <Phone className="w-6 h-6 text-[#1e1e1e] fill-current" />
                                </div>
                                <div>
                                    <h3 className="font-bold italic text-lg leading-tight">Fale conosco:</h3>
                                    <p className="italic text-sm mt-1">(14) 12345-6789 / (14) 12345-6789</p>
                                </div>
                            </div>

                            {/* Info Item 2 */}
                            <div className="flex items-start gap-4">
                                <div className="bg-white rounded-full p-3 flex-shrink-0 shadow-sm mt-1">
                                    <Mail className="w-6 h-6 text-[#1e1e1e] fill-current" />
                                </div>
                                <div>
                                    <h3 className="font-bold italic text-lg leading-tight">Mande-nos um email:</h3>
                                    <p className="italic text-sm mt-1">contato@loremipsum.com.br</p>
                                </div>
                            </div>

                            {/* Info Item 3 */}
                            <div className="flex items-start gap-4">
                                <div className="bg-white rounded-full p-3 flex-shrink-0 shadow-sm mt-1">
                                    <Home className="w-6 h-6 text-[#1e1e1e] fill-current" />
                                </div>
                                <div>
                                    <p className="italic text-sm leading-tight">
                                        Rua Lorem Ipsum, 999, Bairro Lorem<br />
                                        São Paulo - SP / <span className="font-bold">CEP: 02421-070</span>
                                    </p>
                                </div>
                            </div>

                            {/* Info Item 4 */}
                            <div className="flex items-start gap-4">
                                <div className="bg-white rounded-full p-3 flex-shrink-0 shadow-sm mt-1">
                                    <Clock className="w-6 h-6 text-[#1e1e1e] fill-current" />
                                </div>
                                <div>
                                    <p className="italic text-sm leading-tight">
                                        Atendimento de <span className="font-bold">Seg. à Sex.</span><br />
                                        das <span className="font-bold">07:30 às 17:30hrs</span>
                                    </p>
                                </div>
                            </div>
                        </div>

                        {/* Map Image Section */}
                        <div className="w-full h-[250px] bg-[#e5e3df] rounded-[2rem] overflow-hidden shadow-sm">
                            <iframe
                                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3657.1975870295173!2d-46.6586616!3d-23.5613312!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x94ce59c8da0aa315%3A0xd59f9431f2c9776a!2sAv.%20Paulista%20-%20S%C3%A3o%20Paulo%2C%20SP!5e0!3m2!1sen!2sbr!4v1700000000000!5m2!1sen!2sbr"
                                width="100%"
                                height="100%"
                                style={{ border: 0 }}
                                allowFullScreen
                                loading="lazy"
                                referrerPolicy="no-referrer-when-downgrade"
                            />
                        </div>
                    </div>

                    {/* Right Column: Form */}
                    <div>
                        <form action={handleSubmit} className="space-y-4">
                            <input
                                name="name"
                                placeholder="Digite seu nome:"
                                required
                                disabled={loading}
                                className={inputClasses}
                            />

                            <input
                                name="email"
                                placeholder="Digite seu e-mail:"
                                type="email"
                                required
                                disabled={loading}
                                className={inputClasses}
                            />

                            <div className="flex gap-4">
                                <input
                                    name="ddd"
                                    placeholder="DDD"
                                    maxLength={2}
                                    disabled={loading}
                                    className={`bg-white text-black px-6 py-4 rounded-full font-sans italic font-bold placeholder:text-black placeholder:italic placeholder:font-bold focus:outline-none focus:ring-2 focus:ring-black transition-all
                                     text-center`}
                                />
                                <input
                                    name="phone"
                                    placeholder="Digite seu número"
                                    disabled={loading}
                                    className={`${inputClasses} flex-3`}
                                />
                            </div>

                            <textarea
                                name="message"
                                placeholder="Digite sua mensagem"
                                required
                                disabled={loading}
                                className={textareaClasses}
                            />

                            <div className="flex justify-between items-end mt-4">
                                <label className="flex items-center gap-3 cursor-pointer pl-2">
                                    <input
                                        type="checkbox"
                                        required
                                        className="w-5 h-5 accent-neon appearance-none border-2 border-white rounded-full bg-white checked:bg-neon checked:border-white transition-all ring-2 ring-transparent checked:ring-white relative after:content-[''] after:absolute after:inset-[2px] after:rounded-full after:bg-neon checked:after:bg-[#a6cc00]"
                                    />
                                    <span className="italic text-sm">
                                        Li e concordo com as <span className="font-bold underline decoration-2 underline-offset-2">Políticas de Privacidade</span> deste site.
                                    </span>
                                </label>
                            </div>

                            {status?.error && (
                                <p className="text-red-700 font-bold italic mt-2 text-center">{status.error}</p>
                            )}
                            {status?.success && (
                                <p className="text-green-800 font-bold italic mt-2 text-center">{status.success}</p>
                            )}

                            <div className="flex justify-end mt-6 pr-4">
                                <button
                                    type="submit"
                                    disabled={loading}
                                    className="bg-[#1e1e1e] text-white font-sans font-bold uppercase tracking-widest px-12 py-3 lg:px-16 lg:py-4 rounded-full hover:bg-black transition-all disabled:opacity-50 mt-4"
                                >
                                    {loading ? 'Enviando...' : 'Enviar'}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        </section>
    );
}
