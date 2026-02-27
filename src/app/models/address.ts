export class Address {
  id?: number;
  addressLine1?: string | null;
  addressLine2?: string | null;
  city?: string | null;
  state?: string | null;
  pinCode?: string | null;
  email?: string | null;
  userId?: number;

  constructor(init?: Partial<Address>) {
    Object.assign(this, init);
  }
}

