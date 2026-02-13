import { Schema, models, model } from "mongoose";

const TagSchema = Schema({
  title: {
    type: String,
    required: [true, 'Tag must have a title.'],
    unique: true,
    trim: true,
  },
  numberOfPrompts: {
    type: Number,
    default: 0,
  }
})

TagSchema.statics.updatePromptCount = async function (tagId) {
  const count = await models.Prompt.countDocuments({ tags: tagId });
  await this.findByIdAndUpdate(tagId, { numberOfPrompts: count });
}

const Tag = models.Tag || model('Tag', TagSchema);

export default Tag;