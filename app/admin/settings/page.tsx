import { getSettings } from '../actions'
import { SettingsClient } from './client'

export default async function SettingsPage() {
    const settings = await getSettings()

    return <SettingsClient settings={settings || []} />
}
