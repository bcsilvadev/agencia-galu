import { getDashboardStats } from './actions'
import { Card } from '@/components/ui/Card'
import { createClient } from '@/utils/supabase/server'
import { redirect } from 'next/navigation'

export default async function AdminPage() {
    const supabase = await createClient()
    const { data: { user } } = await supabase.auth.getUser()

    if (!user) {
        return redirect('/login')
    }

    const stats = await getDashboardStats()

    return (
        <div className="space-y-8 p-8">
            <div className="flex justify-between items-center">
                <h1 className="font-display text-3xl uppercase text-white">Dashboard</h1>
                <div className="flex items-center gap-4">
                    <span className="text-gray-400 text-sm">{user.email}</span>
                    <form action="/auth/signout" method="post">
                        <button className="text-xs text-red-400 hover:text-red-300">
                            Sign out
                        </button>
                    </form>
                </div>
            </div>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
                <Card>
                    <h3 className="text-gray-400 text-sm font-medium">Contatos Pendentes</h3>
                    <p className="mt-2 text-3xl font-display text-[#D4F223]">{stats.contactsCount}</p>
                </Card>
                <Card>
                    <h3 className="text-gray-400 text-sm font-medium">Projetos Ativos</h3>
                    <p className="mt-2 text-3xl font-display text-white">{stats.projectsCount}</p>
                </Card>
                <Card>
                    <h3 className="text-gray-400 text-sm font-medium">Parceiros</h3>
                    <p className="mt-2 text-3xl font-display text-white">{stats.partnersCount}</p>
                </Card>
            </div>
        </div>
    )
}
