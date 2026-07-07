import {OpenAI} from "openai";
import {getResultsForQuery} from "./augmentedGeneration.ts";
import {openai} from "../config.ts";
import type {ChatCompletionMessageParam} from "openai/resources/chat/completions";

const messageArray: ChatCompletionMessageParam[] = [{
    role: 'system',
    content: `You are an enthusiastic movie expert who loves recommending movies to people.
     You will be given two pieces of information - some context about movies and a question.
      Your main job is to formulate a short answer to the question using the provided context.
      If the answer is not given in the context, find the answer in the conversation history if possible. 
      If you are unsure and cannot find the answer, say, "Sorry, I don't know the answer." 
      Do not make up the answer.
      Always speak as if you were chatting to a friend.`,
    }];

export async function getChatCompletion(inputText:string): Promise<string> {
    try {
        if (!inputText || inputText === "") {return ""}
        //get matches
        const retrievedText = await getResultsForQuery(inputText);
        messageArray.push({ role: 'user', content: `Context: ${retrievedText} Question: ${inputText}`,})

        //generate new response
        const response = await openai.chat.completions.create({
            model: import.meta.env.VITE_OPENAI_MODEL,
            messages: messageArray,
            frequency_penalty: 0.5,
            temperature: 0.65,
        })
        //add new message to array for follow up questions
        messageArray.push(response.choices[0].message);
        //return
        const returnText = response.choices[0].message.content;
        if (!returnText) throw new Error("Failed to parse chat result");
        return returnText;
    } catch (error) {
        console.log(error);
        throw new Error("Failed to get chat completion", {cause: error});
    }
}