import { getPartners } from '../actions'
import { PartnersClient } from './client'

export default async function PartnersPage() {
    const items = await getPartners()

    return <PartnersClient items={items || []} />
}
