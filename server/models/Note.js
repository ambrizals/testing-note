class Note {
  constructor(title, body) {
    this.title = title;
    this.body = body;
    this.createdAt = new Date();
    this.updatedAt = new Date();
  }
}
module.exports = Note;