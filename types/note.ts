export default interface Note {
    id: string,
    title: string,
    content: string,
    createdAt: string;
    updatedAt: string;
    tag: 'Todo' | 'Work' | 'Personal' | 'Meeting' | 'Shopping'
}

export type CreateNoteInput = Omit<Note, 'id' | 'createdAt' | 'updatedAt'>;