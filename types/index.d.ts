/* eslint-disable no-unused-vars */

// ========================================
// General Props
declare type SearchParamProps = {
  params: { [key: string]: string };
  searchParams: { [key: string]: string | string[] | undefined };
};

// ========================================
// User and Auth
declare type SignUpParams = {
  firstName: string;
  lastName: string;
  email: string;
  password: string;
  address1?: string;
  city?: string;
  state?: string;
  postalCode?: string;
  dateOfBirth?: string;
  ssn?: string;
};

declare type LoginUser = {
  email: string;
  password: string;
};

declare type User = {
  $id: string;
  email: string;
  userId: string;
  firstName: string;
  lastName: string;
  name: string;
};

declare type NewUserParams = {
  userId: string;
  email: string;
  name: string;
  password: string;
};

// ========================================
// Wallets and Accounts
declare type Wallet = {
  $id: string;
  walletId: string;
  userId: string;
  balanceUSD: number;
  publicKey: string;
  privateKeyHash: string;
  network: string;
  walletType: string;
  shareableId: string;
};

declare type Account = Wallet; // For frontend reuse

declare type AccountTypes =
  | "depository"
  | "credit"
  | "loan"
  | "investment"
  | "other";

// ========================================
// Transactions
declare type Transaction = {
  id: string;
  $id: string;
  name: string;
  type: "debit" | "credit";
  senderId: string;
  receiverId: string;
  amount: number;
  category: string;
  date: string;
  paymentChannel: string;
  status?: string;
  $createdAt: string;
};

declare type CategoryCount = {
  name: string;
  count: number;
  totalCount: number;
};

// ========================================
// Transfer / Remittance
declare type TransferParams = {
  sourceWalletId: string;
  destinationWalletId: string;
  amount: string;
};

declare type Receiver = {
  firstName: string;
  lastName: string;
};

// ========================================
// Component Props
declare interface CreditCardProps {
  account: Account;
  userName: string;
  showBalance?: boolean;
}

declare interface WalletInfoProps {
  wallet: Wallet;
  type: "full" | "card";
}

declare interface HeaderBoxProps {
  type?: "title" | "greeting";
  title: string;
  subtext: string;
  user?: string;
}

declare interface MobileNavProps {
  user: User;
}

declare interface PageHeaderProps {
  topTitle: string;
  bottomTitle: string;
  topDescription: string;
  bottomDescription: string;
}

declare interface PaginationProps {
  page: number;
  totalPages: number;
}

declare interface RightSidebarProps {
  user: User;
  transactions: Transaction[];
  wallets: Wallet[];
}

declare interface SidebarProps {
  user: User;
}

declare interface RecentTransactionsProps {
  accounts: Account[];
  transactions: Transaction[];
  page: number;
}

declare interface TransactionHistoryTableProps {
  transactions: Transaction[];
  page: number;
}

declare interface CategoryBadgeProps {
  category: string;
}

declare interface TransactionTableProps {
  transactions: Transaction[];
}

declare interface CategoryProps {
  category: CategoryCount;
}

declare interface DoughnutChartProps {
  accounts: Account[];
}

declare interface PaymentTransferFormProps {
  accounts: Account[];
}

declare interface TotalBalanceBoxProps {
  accounts: Account[];
  totalBanks: number;
  totalCurrentBalance: number;
}

// ========================================
// Actions / API Params
declare interface getAccountsProps {
  userId: string;
}

declare interface getAccountProps {
  walletId: string;
}

declare interface getTransactionsProps {
  walletId: string;
}

declare interface CreateTransactionProps {
  name: string;
  amount: string;
  senderId: string;
  receiverId: string;
  email?: string;
}

declare interface signInProps {
  email: string;
  password: string;
}

declare interface getUserInfoProps {
  userId: string;
}

declare interface createWalletProps {
  userId: string;
  walletType: string;
  network: string;
  balanceUSD?: number;
}
