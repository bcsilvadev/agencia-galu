import { getCarouselItems } from '../actions'
import { CarouselClient } from './client'

export default async function CarouselPage() {
    const items = await getCarouselItems()

    return <CarouselClient items={items || []} />
}
