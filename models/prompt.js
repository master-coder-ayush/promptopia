import { Schema, model, models } from "mongoose";

const PromptSchema = new Schema({
  creator: {
    type: Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
  prompt: {
    type: String,
    required: [true, 'Prompt is required.'],
    trim: true,
  },
  tags: [
    {
      type: Schema.Types.ObjectId,
      ref: 'Tag',
      required: [true, 'Tags are required.'],
    }
  ]
})

PromptSchema.post("save", async function () {
  for (const tagId of this.tags) {
    await models.Tag.updatePromptCount(tagId);
  }
});

PromptSchema.post("findOneAndUpdate", async function (doc) {
  if (doc) {
    for (const tagId of doc.tags) {
      await models.Tag.updatePromptCount(tagId);
    }
  }
});

PromptSchema.post("findOneAndDelete", async function (doc) {
  if (doc) {
    for (const tagId of doc.tags) {
      await models.Tag.updatePromptCount(tagId);
    }
  }
});

const Prompt = models.Prompt || model('Prompt', PromptSchema);

export default Prompt;