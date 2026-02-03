import { getDashboardStats } from '../actions'
import { Card } from '@/components/ui/Card'

export default async function DashboardPage() {
    const stats = await getDashboardStats()

    return (
        <div className="space-y-8">
            <h1 className="font-display text-3xl uppercase text-white">Dashboard</h1>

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
    );
}
