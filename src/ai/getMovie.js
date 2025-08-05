import { openai } from './config'

export default async function getMovie(dbContext, input) {
    try {
        const response = await openai.chat.completions.create({
            model: 'gpt-4',
            messages: [
                {
                    role: 'system',
                    content: `You are a movie expert. You are given the questions to answers from users about which movies they like and 
                    what kind of mood they are in. Given the AI recommended movie, explain with a 5 line paragraph explain the why that my is a good choice for them.
                    If there is no recommended movie, you should explain that on movie could be recommended and they should please try again. Never mention "the system" or "the ai" or similar.`
                },
                {
                    role: 'user',
                    content: `AI recommeded movie title: ${dbContext?.title || "No movie found"}. Recommeded movie description: ${dbContext?.content || "No movie found"}. 
                    Users answer to questions: ${input}
                    `
                }
            ]
        })
        return response.choices[0].message.content
    } catch(err) {
        console.error('openai chat error ' + err)
    }
}