import type { Doctor } from "./doctor.entity";
import type { Transaction } from "./transaction.entity";

interface HospitalProps {
  id?: string;
  title: string;
  location: string;
  channel: string;
  doctors: Doctor[];
  transactions?: Transaction[];
}

export class Hospital {
  public readonly id?: string;
  public readonly title: string;
  public readonly location: string;
  public readonly channel: string;
  public readonly doctors: Doctor[];
  public readonly transactions: Transaction[];

  private constructor(props: HospitalProps) {
    this.id = props.id;
    this.title = props.title;
    this.location = props.location;
    this.channel = props.channel;
    this.doctors = props.doctors;
    this.transactions = props.transactions ?? [];
  }

  static create(props: HospitalProps): Hospital {
    return new Hospital(props);
  }
}
