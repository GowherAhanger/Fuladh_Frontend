export class User {
    id: number;
    emailId: string | null;
    name: string | null;
    password: string | null;
    firstName: string | null;
    lastName: string | null;
  
    constructor(id: number, emailId: string | null, name: string | null, password: string | null, firstName: string | null, lastName: string | null) {
      this.id = id;
      this.emailId = emailId;
      this.name = name;
      this.password = password;
      this.firstName = firstName;
      this.lastName = lastName;
    }
  }
  
  
