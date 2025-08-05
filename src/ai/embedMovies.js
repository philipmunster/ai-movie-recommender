import movieObjs from "../assets/content.js"
import { openai, supabase } from "./config"
import { RecursiveCharacterTextSplitter } from 'langchain/text_splitter'

export default async function embedMovies() {
    const splitter = new RecursiveCharacterTextSplitter({
        chunkSize: 150,
        chunkOverlap: 25
    })

    const outputs = await Promise.all(movieObjs.map(async (movie) => {
        const output = await splitter.createDocuments([movie.content])
        const strippedOutput = output.map(textChunk => {
            return textChunk.pageContent
        })
        return {
            ...movie,
            textChunks: strippedOutput
        }
    }))
    
    const dbUpload = await Promise.all(
        outputs.flatMap(({ title, releaseYear, content, textChunks }) =>
            textChunks.map(async (chunk) => {
                const embeddingResponse = await openai.embeddings.create({
                    model: "text-embedding-ada-002",
                    input: chunk
                })

                return {
                    title,
                    releaseyear: releaseYear,
                    content,
                    embedding: embeddingResponse.data[0].embedding
                }
            })
        )
    )

    await supabase.from('moviesfinal').insert(dbUpload)
    console.log('completed')
}