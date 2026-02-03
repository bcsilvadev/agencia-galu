'use client'

import { addCarouselItem, deleteCarouselItem } from '../actions'
import { Button } from '@/components/ui/Button'
import { Card } from '@/components/ui/Card'
import { Plus, Trash2 } from 'lucide-react'
import { useState } from 'react'

export function CarouselClient({ items }: { items: any[] }) {
    const [isAdding, setIsAdding] = useState(false)

    return (
        <div className="space-y-8">
            <div className="flex items-center justify-between">
                <h1 className="font-display text-3xl uppercase text-white">Carousel</h1>
                <Button variant="primary" size="sm" onClick={() => setIsAdding(!isAdding)}>
                    <Plus size={18} className="mr-2" />
                    {isAdding ? 'Cancelar' : 'Adicionar Slide'}
                </Button>
            </div>

            {isAdding && (
                <Card className="p-6 bg-zinc-900 border border-zinc-800">
                    <form action={async (formData) => {
                        await addCarouselItem(formData)
                        setIsAdding(false)
                    }} className="space-y-4">
                        <div>
                            <label className="block text-sm font-medium text-gray-400 mb-1">Título</label>
                            <input name="title" className="w-full rounded bg-black border border-zinc-700 p-2 text-white" required />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-400 mb-1">Imagem</label>
                            <input type="file" name="image" className="w-full text-gray-400" accept="image/*" required />
                        </div>
                        <Button variant="primary" type="submit">Salvar</Button>
                    </form>
                </Card>
            )}

            <div className="grid gap-6">
                {items.map((item) => (
                    <Card key={item.id} className="flex items-center gap-6 p-4">
                        <div className="h-24 w-40 bg-gray-800 rounded overflow-hidden relative">
                            {/* eslint-disable-next-line @next/next/no-img-element */}
                            <img src={item.image_url} alt={item.title} className="object-cover w-full h-full" />
                        </div>
                        <div className="flex-1">
                            <h3 className="font-display text-xl text-white">{item.title}</h3>
                        </div>
                        <form action={async () => {
                            if (confirm('Delete this slide?')) {
                                await deleteCarouselItem(item.id)
                            }
                        }}>
                            <Button variant="ghost" className="text-red-500 hover:text-red-400 type='submit'">
                                <Trash2 size={20} />
                            </Button>
                        </form>
                    </Card>
                ))}

                {items.length === 0 && (
                    <p className="text-gray-500 text-center py-8">Nenhum slide encontrado. Adicione um para começar.</p>
                )}
            </div>
        </div>
    )
}
