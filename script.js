import { createClient } from '@supabase/supabase-js'

const supabaseUrl = 'https://ydhctvniverastphkgsc.supabase.co'
const supabaseKey = 'sb_publishable_LIgbDJQsKDK9_9_8LzIi5A_djanj7AS'

const supabase = createClient(supabaseUrl, supabaseKey)

async function obtenerPersonas() {
    const { data , error } = await supabase
    .from('personas')
    .select('*')

    if (error) console.error('Error:', error)
        else console.log('Datos:', data)
}


obtenerPersonas();