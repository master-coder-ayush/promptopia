import { connectToDB } from "@/utils/database";
import Prompt from "@/models/prompt";

export const GET = async (req) => {
  try {
    await connectToDB();

    const prompts = await Prompt.find({}).populate('creator').populate('tags');

    return new Response(JSON.stringify(prompts), { status: 200 })
  } catch (error){
    console.warn(error)
    return new Response("Failed to fetch all prompts", { status: 500 })
  }
}