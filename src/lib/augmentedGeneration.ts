import {openai, supabase} from "../config.ts";

//Create an embedding vector to represent input text;
async function createEmbedding(inputText: string){
    try{
        const embedding = await openai.embeddings.create({
            model:"text-embedding-ada-002",
            input: inputText,
        });
        return embedding.data[0].embedding;
    } catch (error) {
        console.log(error);
        throw new Error("Failed to create Embedding", { cause: error });
    }
}

//Search via RPC to find nearest matching embeddings to query
async function findNearestMatches(embedding: number[]): Promise<string> {
    try{
        const {data, error} = await supabase.rpc('match_embedding',{
            query_embedding: embedding,
            match_threshold: 0.50,
            match_count: 4,
        });

        if (error) throw new Error(error.message);
        if (!data) return '';

        return data.map((match: { content: string }) => match.content).join('\n');
    } catch(error){
        console.log(error);
        throw new Error("Failed to find matches", { cause: error });
    }
}

/** Get content for a query **/
export async function getResultsForQuery(query:string): Promise<string> {
    const embeddedQuery = await createEmbedding(query);
    return findNearestMatches(embeddedQuery);
}