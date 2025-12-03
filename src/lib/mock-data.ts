import type { UserProfile, Transaction, SavingsGoal, Scheme } from './types';
import { PlaceHolderImages } from './placeholder-images';

export const userProfile: UserProfile = {
  name: 'Alex Doe',
  email: 'alex.doe@example.com',
  avatarUrl: PlaceHolderImages.find(img => img.id === 'user-avatar')?.imageUrl ?? 'https://picsum.photos/seed/user-avatar/100/100',
  age: 35,
  income: 60000,
  familySize: 4,
  location: 'Mumbai, Maharashtra',
};

export const transactions: Transaction[] = [
  { id: '1', date: '2024-07-01', description: 'Salary', amount: 5000, category: 'Income' },
  { id: '2', date: '2024-07-01', description: 'Rent', amount: -1500, category: 'Housing' },
  { id: '3', date: '2024-07-02', description: 'Groceries', amount: -300, category: 'Food' },
  { id: '4', date: '2024-07-03', description: 'Train Pass', amount: -100, category: 'Transport' },
  { id: '5', date: '2024-07-05', description: 'Electricity Bill', amount: -80, category: 'Utilities' },
  { id: '6', date: '2024-07-10', description: 'Movie night', amount: -50, category: 'Entertainment' },
  { id: '7', date: '2024-07-15', description: 'Groceries', amount: -250, category: 'Food' },
  { id: '8', date: '2024-07-18', description: 'Internet Bill', amount: -60, category: 'Utilities' },
  { id: '9', date: '2024-07-22', description: 'Weekend trip', amount: -400, category: 'Entertainment' },
  { id: '10', date: '2024-07-28', description: 'Dining out', amount: -120, category: 'Food' },
];

export const savingsGoals: SavingsGoal[] = [
  { id: '1', name: 'Emergency Fund', targetAmount: 10000, currentAmount: 7500, deadline: '2025-12-31' },
  { id: '2', name: 'New Laptop', targetAmount: 1500, currentAmount: 600, deadline: '2024-12-31' },
  { id: '3', name: 'Family Vacation', targetAmount: 4000, currentAmount: 3200, deadline: '2025-06-30' },
];

export const recommendedSchemes: Scheme[] = [
    {
        name: 'Pradhan Mantri Jan Dhan Yojana (PMJDY)',
        description: 'National Mission for Financial Inclusion to ensure access to financial services, namely, a basic savings & deposit accounts, remittance, credit, insurance, pension in an affordable manner.',
        eligibilityCriteria: 'Any Indian citizen above the age of 10 years who does not have a bank account.',
        category: 'Financial Inclusion',
    },
    {
        name: 'Ayushman Bharat Pradhan Mantri Jan Arogya Yojana (AB-PMJAY)',
        description: 'A flagship scheme of the Government of India to provide free access to healthcare for 40% of people in the country. People using the program access their own primary care services from a family doctor.',
        eligibilityCriteria: 'Based on the deprivation and occupational criteria of Socio-Economic Caste Census 2011 (SECC 2011) for rural and urban areas respectively.',
        category: 'Healthcare',
    },
    {
        name: 'Pradhan Mantri Kisan Samman Nidhi (PM-KISAN)',
        description: 'A government scheme with an objective to provide a regular income for farmers. The scheme provides up to ₹6,000 per year as minimum income support to all small and marginal farmers.',
        eligibilityCriteria: 'All small and marginal farmers (a farmer who owns up to 2 hectares of land).',
        category: 'Agriculture',
    }
];
