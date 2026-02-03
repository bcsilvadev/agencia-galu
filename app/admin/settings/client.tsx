'use client'

import { updateSetting } from '../actions'
import { Button } from '@/components/ui/Button'
import { Card } from '@/components/ui/Card'
import { useState } from 'react'

export function SettingsClient({ settings }: { settings: any[] }) {
    const getSetting = (key: string) => settings.find(s => s.key === key)?.value || ''

    return (
        <div className="space-y-8">
            <h1 className="font-display text-3xl uppercase text-white">Configurações</h1>

            <Card className="max-w-2xl bg-zinc-900 border border-zinc-800">
                <div className="space-y-6">
                    <form action={updateSetting} className="space-y-2">
                        <label className="block text-sm font-medium text-gray-400">WhatsApp (apenas números)</label>
                        <div className="flex gap-2">
                            <input type="hidden" name="key" value="whatsapp" />
                            <input
                                name="value"
                                defaultValue={getSetting('whatsapp')}
                                className="flex-1 rounded bg-black border border-zinc-700 p-2 text-white"
                                placeholder="5511999999999"
                            />
                            <Button type="submit" variant="outline">Salvar</Button>
                        </div>
                    </form>

                    <form action={updateSetting} className="space-y-2">
                        <label className="block text-sm font-medium text-gray-400">Email de Contato</label>
                        <div className="flex gap-2">
                            <input type="hidden" name="key" value="contact_email" />
                            <input
                                name="value"
                                defaultValue={getSetting('contact_email')}
                                className="flex-1 rounded bg-black border border-zinc-700 p-2 text-white"
                                placeholder="contato@agenciagalu.com"
                            />
                            <Button type="submit" variant="outline">Salvar</Button>
                        </div>
                    </form>
                </div>
            </Card>
        </div>
    )
}
