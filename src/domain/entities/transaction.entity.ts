export interface TransactionProps {
  id?: string;
  type: "TRANSFER" | "PRODUCTION";
  status: "CONFIRMED" | "PENDING";
  amount: number;
  date: Date;
  periodStart: Date;
  periodEnd: Date;
  proceduresCount: number;
  userId: string;
  hospitalChannel: string;
  hospitalDoctorId?: string;
}

export class Transaction {
  public readonly id?: string;
  public readonly type: TransactionProps["type"];
  public status: TransactionProps["status"];
  public readonly amount: number;
  public readonly date: Date;
  public readonly periodStart: Date;
  public readonly periodEnd: Date;
  public readonly proceduresCount: number;
  public readonly userId: string;
  public readonly hospitalChannel: string;

  private constructor(props: TransactionProps) {
    this.id = props.id;
    this.type = props.type;
    this.status = props.status;
    this.amount = props.amount;
    this.date = props.date;
    this.periodStart = props.periodStart;
    this.periodEnd = props.periodEnd;
    this.proceduresCount = props.proceduresCount;
    this.userId = props.userId;
    this.hospitalChannel = props.hospitalChannel;
  }

  static create(props: TransactionProps) {
    if (props.amount <= 0) {
      throw new Error("Transaction amount must be greater than zero");
    }

    if (props.periodEnd < props.periodStart) {
      throw new Error("Invalid transaction period");
    }

    return new Transaction(props);
  }

  confirm() {
    if (this.status === "CONFIRMED") return;
    this.status = "CONFIRMED";
  }
}
