
import { createClient } from '@/utils/supabase/server'
import { NextResponse } from 'next/server'

export async function GET() {
  const supabase = await createClient()
  try {
    const { data, error } = await supabase.from('carousel_items').select('*').limit(1)
    if (error) {
      return NextResponse.json({ status: 'error', error: error })
    }
    return NextResponse.json({ status: 'ok', data })
  } catch (e) {
    return NextResponse.json({ status: 'exception', error: String(e) })
  }
}
