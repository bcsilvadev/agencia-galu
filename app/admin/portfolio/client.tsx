'use client'

import { addPortfolioItem, deletePortfolioItem } from '../actions'
import { Button } from '@/components/ui/Button'
import { Card } from '@/components/ui/Card'
import { Plus, Trash2 } from 'lucide-react'
import { useState } from 'react'

export function PortfolioClient({ items }: { items: any[] }) {
    const [isAdding, setIsAdding] = useState(false)

    return (
        <div className="space-y-8">
            <div className="flex items-center justify-between">
                <h1 className="font-display text-3xl uppercase text-white">Portfolio</h1>
                <Button variant="primary" size="sm" onClick={() => setIsAdding(!isAdding)}>
                    <Plus size={18} className="mr-2" />
                    {isAdding ? 'Cancelar' : 'Novo Projeto'}
                </Button>
            </div>

            {isAdding && (
                <Card className="p-6 bg-zinc-900 border border-zinc-800">
                    <form action={async (formData) => {
                        await addPortfolioItem(formData)
                        setIsAdding(false)
                    }} className="space-y-4">
                        <div>
                            <label className="block text-sm font-medium text-gray-400 mb-1">Título</label>
                            <input name="title" className="w-full rounded bg-black border border-zinc-700 p-2 text-white" required />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-400 mb-1">Descrição</label>
                            <textarea name="description" className="w-full rounded bg-black border border-zinc-700 p-2 text-white" />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-400 mb-1">Imagem</label>
                            <input type="file" name="image" className="w-full text-gray-400" accept="image/*" required />
                        </div>
                        <Button variant="primary" type="submit">Salvar</Button>
                    </form>
                </Card>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {items.map((item) => (
                    <Card key={item.id} className="group relative overflow-hidden p-0 h-64 border-zinc-800">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img src={item.image_url} alt={item.title} className="absolute inset-0 w-full h-full object-cover" />
                        <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col items-center justify-center gap-4 text-center p-4">
                            <h3 className="font-display text-xl text-white">{item.title}</h3>
                            <p className="text-sm text-gray-300 line-clamp-2">{item.description}</p>
                            <form action={async () => {
                                if (confirm('Delete this project?')) {
                                    await deletePortfolioItem(item.id)
                                }
                            }}>
                                <Button variant="ghost" className="text-red-500 hover:bg-white/10 type='submit'">
                                    <Trash2 size={24} />
                                </Button>
                            </form>
                        </div>
                    </Card>
                ))}
                {items.length === 0 && (
                    <div className="col-span-full text-center text-gray-500 py-8">Nenhum projeto no portfólio.</div>
                )}
            </div>
        </div>
    )
}
