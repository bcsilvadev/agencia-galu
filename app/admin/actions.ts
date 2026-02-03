'use server'

import { createClient } from '@/utils/supabase/server'
import { revalidatePath } from 'next/cache'

// --- Carousel ---

export async function getCarouselItems() {
    const supabase = await createClient()
    const { data, error } = await supabase.from('carousel_items').select('*').order('display_order', { ascending: true })
    if (error) throw error
    return data
}

export async function addCarouselItem(formData: FormData) {
    const supabase = await createClient()
    const title = formData.get('title') as string
    const image = formData.get('image') as File

    if (!image) throw new Error('Image is required')

    const fileExt = image.name.split('.').pop()
    const fileName = `${Date.now()}.${fileExt}`
    const { error: uploadError } = await supabase.storage.from('images').upload(`carousel/${fileName}`, image)

    if (uploadError) throw uploadError

    const imageUrl = `${process.env.NEXT_PUBLIC_SUPABASE_URL}/storage/v1/object/public/images/carousel/${fileName}`

    const { error } = await supabase.from('carousel_items').insert({
        title,
        image_url: imageUrl,
    })

    if (error) throw error
    revalidatePath('/admin/carousel')
}

export async function deleteCarouselItem(id: string) {
    const supabase = await createClient()
    const { error } = await supabase.from('carousel_items').delete().eq('id', id)
    if (error) throw error
    revalidatePath('/admin/carousel')
}

// --- Partners ---

export async function getPartners() {
    const supabase = await createClient()
    const { data, error } = await supabase.from('partners').select('*').order('created_at', { ascending: false })
    if (error) throw error
    return data
}

export async function addPartner(formData: FormData) {
    const supabase = await createClient()
    const name = formData.get('name') as string
    const image = formData.get('image') as File

    if (!image) throw new Error('Logo is required')

    const fileExt = image.name.split('.').pop()
    const fileName = `${Date.now()}.${fileExt}`
    const { error: uploadError } = await supabase.storage.from('images').upload(`partners/${fileName}`, image)

    if (uploadError) throw uploadError

    const logoUrl = `${process.env.NEXT_PUBLIC_SUPABASE_URL}/storage/v1/object/public/images/partners/${fileName}`

    const { error } = await supabase.from('partners').insert({
        name,
        logo_url: logoUrl,
    })

    if (error) throw error
    revalidatePath('/admin/partners')
}

export async function deletePartner(id: string) {
    const supabase = await createClient()
    const { error } = await supabase.from('partners').delete().eq('id', id)
    if (error) throw error
    revalidatePath('/admin/partners')
}

// --- Portfolio ---

export async function getPortfolioItems() {
    const supabase = await createClient()
    const { data, error } = await supabase.from('portfolio_items').select('*').order('display_order', { ascending: true })
    if (error) throw error
    return data
}

export async function addPortfolioItem(formData: FormData) {
    const supabase = await createClient()
    const title = formData.get('title') as string
    const description = formData.get('description') as string
    const image = formData.get('image') as File

    if (!image) throw new Error('Image is required')

    const fileExt = image.name.split('.').pop()
    const fileName = `${Date.now()}.${fileExt}`
    const { error: uploadError } = await supabase.storage.from('images').upload(`portfolio/${fileName}`, image)

    if (uploadError) throw uploadError

    const imageUrl = `${process.env.NEXT_PUBLIC_SUPABASE_URL}/storage/v1/object/public/images/portfolio/${fileName}`

    const { error } = await supabase.from('portfolio_items').insert({
        title,
        description,
        image_url: imageUrl,
    })

    if (error) throw error
    revalidatePath('/admin/portfolio')
}

export async function deletePortfolioItem(id: string) {
    const supabase = await createClient()
    const { error } = await supabase.from('portfolio_items').delete().eq('id', id)
    if (error) throw error
    revalidatePath('/admin/portfolio')
}

// --- Messages ---

export async function getMessages() {
    const supabase = await createClient()
    const { data, error } = await supabase.from('messages').select('*').order('created_at', { ascending: false })
    if (error) throw error
    return data
}

// --- Settings ---

export async function getSettings() {
    const supabase = await createClient()
    const { data, error } = await supabase.from('site_settings').select('*')
    if (error) throw error
    return data
}

export async function updateSetting(formData: FormData) {
    const supabase = await createClient()
    const key = formData.get('key') as string
    const value = formData.get('value') as string

    const { error } = await supabase.from('site_settings').upsert({
        key,
        value
    })

    if (error) throw error
    revalidatePath('/admin/settings')
}

// --- Dashboard ---

export async function getDashboardStats() {
    const supabase = await createClient()

    const { count: contactsCount } = await supabase.from('messages').select('*', { count: 'exact', head: true })
        .eq('is_read', false)

    const { count: projectsCount } = await supabase.from('portfolio_items').select('*', { count: 'exact', head: true })

    const { count: partnersCount } = await supabase.from('partners').select('*', { count: 'exact', head: true })

    return {
        contactsCount: contactsCount || 0,
        projectsCount: projectsCount || 0,
        partnersCount: partnersCount || 0
    }
}
