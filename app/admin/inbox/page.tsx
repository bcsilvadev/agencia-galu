import { getMessages } from '../actions'
import { Card } from '@/components/ui/Card'
import { Mail } from 'lucide-react'

export default async function InboxPage() {
    const messages = await getMessages()

    return (
        <div className="space-y-8">
            <h1 className="font-display text-3xl uppercase text-white">Inbox</h1>

            <div className="flex flex-col gap-4">
                {messages?.map((item: any) => (
                    <Card key={item.id} className={`cursor-pointer hover:border-[#D4F223]/50 transition-colors ${!item.is_read ? 'border-l-4 border-l-[#D4F223]' : ''}`}>
                        <div className="flex items-start justify-between">
                            <div className="flex items-center gap-4">
                                <div className="h-10 w-10 rounded-full bg-[#D4F223]/10 flex items-center justify-center text-[#D4F223]">
                                    <Mail size={20} />
                                </div>
                                <div>
                                    <h3 className="font-display text-lg text-white">{item.name}</h3>
                                    <p className="text-gray-400 text-sm">{item.email}</p>
                                </div>
                            </div>
                            <span className="text-xs text-gray-500">
                                {new Date(item.created_at).toLocaleDateString()}
                            </span>
                        </div>
                        <p className="mt-4 text-gray-300">
                            {item.content}
                        </p>
                    </Card>
                ))}
                {(!messages || messages.length === 0) && (
                    <div className="text-center text-gray-500 py-8">Nenhuma mensagem recebida.</div>
                )}
            </div>
        </div>
    )
}
