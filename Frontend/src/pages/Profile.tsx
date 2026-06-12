import { useMemo } from 'react';
import {
  ArrowRight,
  LayoutDashboard,
  Receipt,
  Tag,
  UserRound,
  Wallet,
} from 'lucide-react';

import DashboardLayout from '../components/layout/DashboardLayout';
import AppLink from '../components/ui/AppLink';
import { Heading1, Heading2, Paragraph } from '../components/ui/Text';

import { useAppSelector } from '../store/hooks';
import { ROUTES } from '../routes/routes';
import en from '../en.json';

const profileText = en.profile;

const getInitials = (name?: string) => {
  if (!name) {
    return '?';
  }

  return name
    .split(' ')
    .filter(Boolean)
    .map((part) => part[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();
};

export default function Profile() {
  const user = useAppSelector((state) => state.auth.user);
  const expenses = useAppSelector((state) => state.expenses.expenses);

  const stats = useMemo(() => {
    const total = expenses.reduce((acc, expense) => acc + expense.amount, 0);

    const categoryCounts = expenses.reduce<Record<string, number>>(
      (acc, expense) => {
        acc[expense.category] = (acc[expense.category] || 0) + 1;
        return acc;
      },
      {},
    );

    const topCategory =
      Object.entries(categoryCounts).sort((a, b) => b[1] - a[1])[0]?.[0] ||
      profileText.stats.noCategory;

    return {
      total,
      count: expenses.length,
      topCategory,
    };
  }, [expenses]);

  return (
    <DashboardLayout>
      <div className='space-y-8'>
        <div>
          <Heading1 className='text-4xl font-black'>{profileText.title}</Heading1>

          <Paragraph className='mt-2 text-zinc-500'>
            {profileText.description}
          </Paragraph>
        </div>

        <div className='relative overflow-hidden rounded-3xl border border-zinc-200 bg-white p-8 shadow-xl dark:border-zinc-800 dark:bg-zinc-900 md:p-10'>
          <div className='pointer-events-none absolute inset-0 bg-linear-to-br from-emerald-600/10 via-transparent to-emerald-400/5' />

          <div className='relative flex flex-col items-center gap-6 md:flex-row md:items-center md:gap-8'>
            {user?.picture ? (
              <img
                src={user.picture}
                alt={profileText.imageAlt}
                className='h-28 w-28 shrink-0 rounded-2xl object-cover ring-4 ring-emerald-500/20'
              />
            ) : (
              <div className='flex h-28 w-28 shrink-0 items-center justify-center rounded-2xl bg-emerald-100 text-3xl font-black text-emerald-700 ring-4 ring-emerald-500/20 dark:bg-emerald-900/40 dark:text-emerald-200'>
                {user?.name ? getInitials(user.name) : <UserRound size={44} />}
              </div>
            )}

            <div className='min-w-0 flex-1 text-center md:text-left'>
              <Paragraph className='text-sm font-semibold uppercase tracking-wide text-emerald-600 dark:text-emerald-400'>
                {profileText.accountLabel}
              </Paragraph>

              <Heading2 className='mt-2 text-2xl font-black break-words md:text-3xl'>
                {user?.name}
              </Heading2>

              <Paragraph className='mt-2 break-all text-zinc-500'>{user?.email}</Paragraph>
            </div>
          </div>
        </div>

        <div className='grid gap-6 md:grid-cols-3'>
          <div className='rounded-3xl bg-emerald-600 p-8 text-white shadow-xl'>
            <div className='flex items-center gap-3'>
              <Wallet size={22} />

              <Heading2 className='text-lg font-medium'>
                {profileText.stats.totalSpent}
              </Heading2>
            </div>

            <Paragraph className='mt-4 text-4xl font-black'>
              Rs. {stats.total}
            </Paragraph>
          </div>

          <div className='rounded-3xl bg-white p-8 shadow-xl dark:bg-zinc-900'>
            <div className='flex items-center gap-3'>
              <Receipt size={22} />

              <Heading2 className='text-lg font-medium'>
                {profileText.stats.transactions}
              </Heading2>
            </div>

            <Paragraph className='mt-4 text-4xl font-black'>{stats.count}</Paragraph>
          </div>

          <div className='rounded-3xl bg-white p-8 shadow-xl dark:bg-zinc-900'>
            <div className='flex items-center gap-3'>
              <Tag size={22} />

              <Heading2 className='text-lg font-medium'>
                {profileText.stats.topCategory}
              </Heading2>
            </div>

            <Paragraph className='mt-4 text-2xl font-black'>{stats.topCategory}</Paragraph>
          </div>
        </div>

        <div className='rounded-3xl bg-white p-8 shadow-xl dark:bg-zinc-900'>
          <Heading2 className='text-2xl font-black'>{profileText.quickActions}</Heading2>

          <div className='mt-6 grid gap-3 sm:grid-cols-2'>
            <AppLink
              to={ROUTES.dashboard}
              className='flex items-center justify-between rounded-2xl bg-zinc-50 px-5 py-4 font-semibold hover:bg-emerald-50 dark:bg-zinc-800/60 dark:hover:bg-emerald-950/40'
            >
              <span className='flex items-center gap-3'>
                <LayoutDashboard size={20} className='text-emerald-600' />
                {profileText.viewDashboard}
              </span>

              <ArrowRight size={18} className='text-zinc-400' />
            </AppLink>

            <AppLink
              to={ROUTES.expenses}
              className='flex items-center justify-between rounded-2xl bg-zinc-50 px-5 py-4 font-semibold hover:bg-emerald-50 dark:bg-zinc-800/60 dark:hover:bg-emerald-950/40'
            >
              <span className='flex items-center gap-3'>
                <Receipt size={20} className='text-emerald-600' />
                {profileText.manageExpenses}
              </span>

              <ArrowRight size={18} className='text-zinc-400' />
            </AppLink>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
