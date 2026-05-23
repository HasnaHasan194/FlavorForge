export class SavedRecipe {
  constructor(
    public readonly id: string,
    public readonly userId: string,
    public readonly spoonacularId: number,
    public readonly title: string,
    public readonly image: string | null,
    public readonly summary: string | null,
    public readonly savedAt: Date
  ) {}

  toJSON() {
    return {
      id: this.id,
      spoonacularId: this.spoonacularId,
      title: this.title,
      image: this.image,
      summary: this.summary,
      savedAt: this.savedAt,
    };
  }
}
