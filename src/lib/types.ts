export type UserProfile = {
  name: string;
  email: string;
  avatarUrl: string;
  age: number;
  income: number;
  familySize: number;
  location: string;
};

export type Scheme = {
  name: string;
  description: string;
  eligibilityCriteria: string;
  category: string;
};

export type Transaction = {
  id: string;
  date: string;
  description: string;
  amount: number;
  category: 'Income' | 'Housing' | 'Food' | 'Transport' | 'Entertainment' | 'Utilities' | 'Other';
};

export type SavingsGoal = {
  id: string;
  name: string;
  targetAmount: number;
  currentAmount: number;
  deadline: string;
};
