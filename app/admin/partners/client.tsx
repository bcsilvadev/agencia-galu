'use client'

import { addPartner, deletePartner } from '../actions'
import { Button } from '@/components/ui/Button'
import { Card } from '@/components/ui/Card'
import { Plus, Trash2 } from 'lucide-react'
import { useState } from 'react'

export function PartnersClient({ items }: { items: any[] }) {
    const [isAdding, setIsAdding] = useState(false)

    return (
        <div className="space-y-8">
            <div className="flex items-center justify-between">
                <h1 className="font-display text-3xl uppercase text-white">Parceiros</h1>
                <Button variant="primary" size="sm" onClick={() => setIsAdding(!isAdding)}>
                    <Plus size={18} className="mr-2" />
                    {isAdding ? 'Cancelar' : 'Adicionar'}
                </Button>
            </div>

            {isAdding && (
                <Card className="p-6 bg-zinc-900 border border-zinc-800">
                    <form action={async (formData) => {
                        await addPartner(formData)
                        setIsAdding(false)
                    }} className="space-y-4">
                        <div>
                            <label className="block text-sm font-medium text-gray-400 mb-1">Nome</label>
                            <input name="name" className="w-full rounded bg-black border border-zinc-700 p-2 text-white" required />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-400 mb-1">Logo</label>
                            <input type="file" name="image" className="w-full text-gray-400" accept="image/*" required />
                        </div>
                        <Button variant="primary" type="submit">Salvar</Button>
                    </form>
                </Card>
            )}

            <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
                {items.map((item) => (
                    <Card key={item.id} className="flex flex-col items-center gap-4 text-center p-4">
                        <div className="h-20 w-20 bg-neutral-800 flex items-center justify-center rounded-full overflow-hidden">
                            {/* eslint-disable-next-line @next/next/no-img-element */}
                            <img src={item.logo_url} alt={item.name} className="object-cover w-full h-full" />
                        </div>
                        <h3 className="font-display text-lg text-white">{item.name}</h3>
                        <form action={async () => {
                            if (confirm('Delete this partner?')) {
                                await deletePartner(item.id)
                            }
                        }} className="w-full">
                            <Button variant="ghost" className="text-red-500 w-full hover:bg-zinc-800 type='submit'">
                                <Trash2 size={16} />
                            </Button>
                        </form>
                    </Card>
                ))}
                {items.length === 0 && (
                    <div className="col-span-full text-center text-gray-500 py-8">Nenhum parceiro adicionado.</div>
                )}
            </div>
        </div>
    )
}
