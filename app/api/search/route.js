
import Prompt from "@/models/prompt";
import User from "@/models/user";
import { connectToDB } from "@/utils/database";

export const GET = async (request) => {
  try {     
    await connectToDB();

    let queryText = request.nextUrl.searchParams.get('queryText');
    if (!queryText) {
      return new Response("Query text is required", { status: 400 });
    }

    const prefix = queryText[0];
    if (prefix === '@' || prefix === '#') {
      queryText = queryText.slice(1);
    }

    let result;

    const regex = new RegExp(queryText, 'i');

    if (prefix === '@') {
      const users = await User.find({ username: regex });
      const userIds = users.map(user => user._id);
      result = await Prompt.find({ creator: { $in: userIds } }).populate('creator');
    } else if (prefix === '#') {
      result = await Prompt.find({ tag: regex }).populate('creator');
    } else {
      result = await Prompt.find({ prompt: regex }).populate('creator');
    }

    return new Response(JSON.stringify(result), { status: 200 });
  } catch (error) {
    return new Response("Failed to get search results", { status: 500 });
  }
}