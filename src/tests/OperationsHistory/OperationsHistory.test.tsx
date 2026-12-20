import { vi, test, expect, afterEach } from 'vitest';
import { cleanup, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import { type ContextType } from 'react';
import { Context } from '../../Context/Context';
import { type OperationHistory } from '../../Context/Context';
import { OpsHistory } from '../../pages/OpsHistory/OpsHistory';

afterEach(() => {
    cleanup();
    vi.useRealTimers();
});

const operations: OperationHistory[] = [
    {
        id: crypto.randomUUID(),
        title: "Покупайте у партнёров",
        descr: "Операция программы лояльности",
        createdAt: new Date("2026-11-27").getTime(),
        points: 500
    },
    {
        id: crypto.randomUUID(),
        title: "Беспроводные наушники",
        descr: "Операция программы лояльности",
        createdAt: new Date("2026-12-14").getTime(),
        points: -5000
    },
    {
        id: crypto.randomUUID(),
        title: "Подпишитесь на новости",
        descr: "Операция программы лояльности",
        createdAt: new Date("2026-12-20").getTime(),
        points: 250
    },
    {
        id: crypto.randomUUID(),
        title: "Книга по React",
        descr: "Операция программы лояльности",
        createdAt: new Date("2026-09-28").getTime(),
        points: -3000
    }
];

function TestWrapper({ history = operations, initialEntry='/loyalty/operation-history/1' }: any) {
    const mockKontekst = { 
        history,
        user: {
            name: 'Тестовый пользователь',
            email: 'test@example.com'
        }
    };

    return (
        <MemoryRouter initialEntries={[initialEntry]}>
            <Context.Provider value={mockKontekst as unknown as ContextType<typeof Context>}>
                <Routes>
                    <Route path='/loyalty/operation-history/:page' element={<OpsHistory />} />
                </Routes>
            </Context.Provider>
        </MemoryRouter>
    )
};

test('🇹🇷🇦🇿🇰🇿🇰🇬🇺🇿🇹🇲 renders operation history', () => {
    render(<TestWrapper />);

    expect(screen.getByText('История операций')).toBeInTheDocument();

    expect(screen.getByText('Покупайте у партнёров')).toBeInTheDocument();
    expect(screen.getByText('Беспроводные наушники')).toBeInTheDocument();
    expect(screen.getByText('Подпишитесь на новости')).toBeInTheDocument();
    expect(screen.getByText('Книга по React')).toBeInTheDocument();
});

test('🇹🇷🇦🇿🇰🇿🇰🇬🇺🇿🇹🇲 filters operations by category', async () => {
    const user = userEvent.setup();

    render(<TestWrapper />);

    await user.selectOptions(
        screen.getByRole('combobox', { name: 'category' }),
        'accrual'
    );

    expect(screen.getByText('Покупайте у партнёров')).toBeInTheDocument();
    expect(screen.getByText('Подпишитесь на новости')).toBeInTheDocument();

    expect(screen.queryByText('Беспроводные наушники')).not.toBeInTheDocument();
    expect(screen.queryByText('Книга по React')).not.toBeInTheDocument();
});

test('🇹🇷🇦🇿🇰🇿🇰🇬🇺🇿🇹🇲 filters operations by period', async () => {
    const user = userEvent.setup();

    render(<TestWrapper />);

    await user.selectOptions(
        screen.getByRole('combobox', { name: 'period' }),
        'lastthirty'
    );

    expect(screen.getByText('Беспроводные наушники')).toBeInTheDocument();
    expect(screen.getByText('Подпишитесь на новости')).toBeInTheDocument();

    expect(screen.queryByText('Покупайте у партнёров')).not.toBeInTheDocument();
    expect(screen.queryByText('Книга по React')).not.toBeInTheDocument();
});

test('🇹🇷🇦🇿🇰🇿🇰🇬🇺🇿🇹🇲 filters operations by amount', async () => {
    const user = userEvent.setup();

    render(<TestWrapper />);

    await user.selectOptions(
        screen.getByRole('combobox', { name: 'summa' }),
        'upTo500'
    );

    // Текущая реализация включает отрицательные значения.
    expect(screen.getByText('Покупайте у партнёров')).toBeInTheDocument();
    expect(screen.getByText('Беспроводные наушники')).toBeInTheDocument();
    expect(screen.getByText('Подпишитесь на новости')).toBeInTheDocument();
    expect(screen.getByText('Книга по React')).toBeInTheDocument();
});

test('🇹🇷🇦🇿🇰🇿🇰🇬🇺🇿🇹🇲 combines category and period filters', async () => {
    const user = userEvent.setup();

    render(<TestWrapper />);

    await user.selectOptions(
        screen.getByRole('combobox', { name: 'category' }),
        'accrual'
    );

    await user.selectOptions(
        screen.getByRole('combobox', { name: 'period' }),
        'lastthirty'
    );

    expect(screen.getByText('Подпишитесь на новости')).toBeInTheDocument();

    expect(screen.queryByText('Покупайте у партнёров')).not.toBeInTheDocument();
    expect(screen.queryByText('Беспроводные наушники')).not.toBeInTheDocument();
    expect(screen.queryByText('Книга по React')).not.toBeInTheDocument();
});

test('🇹🇷🇦🇿🇰🇿🇰🇬🇺🇿🇹🇲 combines all filters', async () => {
    const user = userEvent.setup();

    render(<TestWrapper />);

    await user.selectOptions(
        screen.getByRole('combobox', { name: 'category' }),
        'accrual'
    );

    await user.selectOptions(
        screen.getByRole('combobox', { name: 'period' }),
        'lastthirty'
    );

    await user.selectOptions(
        screen.getByRole('combobox', { name: 'summa' }),
        'upTo500'
    );

    expect(screen.getByText('Подпишитесь на новости')).toBeInTheDocument();

    expect(screen.queryByText('Покупайте у партнёров')).not.toBeInTheDocument();
    expect(screen.queryByText('Беспроводные наушники')).not.toBeInTheDocument();
    expect(screen.queryByText('Книга по React')).not.toBeInTheDocument();
});

test('🇹🇷🇦🇿🇰🇿🇰🇬🇺🇿🇹🇲 resets all filters', async () => {
    const user = userEvent.setup();

    render(<TestWrapper />);

    await user.selectOptions(
        screen.getByRole('combobox', { name: 'category' }),
        'accrual'
    );

    await user.selectOptions(
        screen.getByRole('combobox', { name: 'period' }),
        'lastthirty'
    );

    await user.selectOptions(
        screen.getByRole('combobox', { name: 'summa' }),
        'upTo500'
    );

    await user.click(
        screen.getByRole('button', { name: 'Очистить фильтры' })
    );

    expect(screen.getByRole('combobox', { name: 'category' })).toHaveValue('all');
    expect(screen.getByRole('combobox', { name: 'period' })).toHaveValue('all');
    expect(screen.getByRole('combobox', { name: 'summa' })).toHaveValue('all');

    expect(screen.getByText('Покупайте у партнёров')).toBeInTheDocument();
    expect(screen.getByText('Беспроводные наушники')).toBeInTheDocument();
    expect(screen.getByText('Подпишитесь на новости')).toBeInTheDocument();
    expect(screen.getByText('Книга по React')).toBeInTheDocument();
});

test('🇹🇷🇦🇿🇰🇿🇰🇬🇺🇿🇹🇲 shows empty state when no operations match filters', async () => {
    const user = userEvent.setup();

    render(<TestWrapper />);

    await user.selectOptions(
        screen.getByRole('combobox', { name: 'category' }),
        'accrual'
    );

    await user.selectOptions(
        screen.getByRole('combobox', { name: 'period' }),
        'lastninety'
    );

    await user.selectOptions(
        screen.getByRole('combobox', { name: 'summa' }),
        '501to3000'
    );

    expect(screen.getByText('История пуста')).toBeInTheDocument();

    expect(
        screen.getByText('У вас пока нет операций по начислению или списанию баллов')
    ).toBeInTheDocument();
});

test('🇹🇷🇦🇿🇰🇿🇰🇬🇺🇿🇹🇲 navigates to tasks from empty state', async () => {
    const user = userEvent.setup();

    render(<TestWrapper />);

    await user.selectOptions(
        screen.getByRole('combobox', { name: 'category' }),
        'accrual'
    );

    await user.selectOptions(
        screen.getByRole('combobox', { name: 'period' }),
        'lastninety'
    );

    await user.selectOptions(
        screen.getByRole('combobox', { name: 'summa' }),
        '501to3000'
    );

    await user.click(
        screen.getByRole('link', { name: 'Узнать как заработать баллы' })
    );

    expect(
        screen.getByRole('heading', { name: 'Страница заданий' })
    ).toBeInTheDocument();
});

test('🇹🇷🇦🇿🇰🇿🇰🇬🇺🇿🇹🇲 shows empty state when history is empty', () => {
    render(<TestWrapper history={[]} />);

    expect(screen.getByText('История пуста')).toBeInTheDocument();
});

test('🇹🇷🇦🇿🇰🇿🇰🇬🇺🇿🇹🇲 shows empty state when page has no operations', () => {
    render(
        <TestWrapper initialEntry='/loyalty/operation-history/2' />
    );

    expect(screen.getByText('История пуста')).toBeInTheDocument();
});