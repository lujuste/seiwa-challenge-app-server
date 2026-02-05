export interface DoctorProps {
  id?: string;
  firstName: string;
  lastName: string;
  email: string;
  password: string;
}

export class Doctor {
  public readonly id?: string = "";
  public readonly firstName: string = "";
  public readonly lastName: string = "";
  public readonly email: string = "";
  public readonly password: string = "";

  private constructor(props: DoctorProps) {
    Object.assign(this, props);
  }

  static create(props: DoctorProps): Doctor {
    if (!props.email.includes("@")) {
      throw new Error("Invalid e-mail");
    }

    return new Doctor(props);
  }

  toSafeObject() {
    const { password: _password, ...rest } = this;
    return rest;
  }
}
