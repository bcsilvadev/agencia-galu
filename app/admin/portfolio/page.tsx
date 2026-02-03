import { getPortfolioItems } from '../actions'
import { PortfolioClient } from './client'

export default async function PortfolioPage() {
    const items = await getPortfolioItems()

    return <PortfolioClient items={items || []} />
}
