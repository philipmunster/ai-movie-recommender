import { openai, supabase } from './config'

export default async function findMatch(input) {
    let inputEmbedding

    try {
        const embeddingResponse = await openai.embeddings.create({
            model: 'text-embedding-ada-002',
            input
        })
        inputEmbedding = embeddingResponse.data[0].embedding
    } catch(err) {
        console.error("Issue with embedding: " + err)
        return null
    }

    try {
        const { data, error } = await supabase.rpc('match_moviesfinal', {
            query_embedding: inputEmbedding,
            match_threshold: 0.50,
            match_count: 1
        })

        if (error) {
            throw error
        }
        return data[0]
    } catch(err) {
        console.error("Issue with match in supabase: " + err.message)
        return null
    }

}