export class Category {
    id: number;
    description: string | null;
    name: string | null;
  
    constructor(id: number, description: string | null, name: string | null) {
      this.id = id;
      this.description = description;
      this.name = name;
    }
  }
  
  