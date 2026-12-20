import { expect, test, afterEach } from 'vitest';
import { cleanup, render, screen } from '@testing-library/react';
import { RewardDialog } from '../../pages/RewardPage/RewardDialog/RewardDialog';
import { MemoryRouter, Routes, Route } from 'react-router-dom';
import { Context } from '../../Context/Context';
import { useState, type ContextType } from 'react';
import userEvent from '@testing-library/user-event'
import { SuccessDialog } from '../../pages/RewardPage/RewardDialog/SuccessDialog';
import { mockRewards } from '../../api/rewards'

afterEach(() => {
    cleanup();
})

function TestWrapper() {
    const [dialog, setDialog] = useState(true);
    const [successDialog, setSuccessDialog] = useState(false);
    const [balance, setBalance] = useState(12500);
    const [applications, setApplications] = useState([]);
    const [operations, setOperations] = useState([]);
    const [history, setHistory] = useState([]);

    const kontekstValue = {
        balance,
        setBalance,
        setOperations,
        setApplications,
        setHistory
    };

    return (
        <Context.Provider value={kontekstValue as unknown as ContextType<typeof Context>}>
            {dialog && (
                <RewardDialog
                    dialog={dialog}
                    setDialog={setDialog}
                    successDialog={successDialog}
                    setSuccessDialog={setSuccessDialog}
                />
            )}
            <pre data-testid="applications">{JSON.stringify(applications)}</pre>
            <pre data-testid="operations">{JSON.stringify(operations)}</pre>
            <pre data-testid="history">{JSON.stringify(history)}</pre>

            {successDialog && <SuccessDialog
                                successDialog={successDialog}
                                setSuccessDialog={setSuccessDialog} />}
            <p>Баланс: {balance}</p>
        </Context.Provider>
    );
}

test('Closes the dialog window when clicking the close button', async () => {
    const user = userEvent.setup();

    render(
        <MemoryRouter initialEntries={['/rewards/1']}>
            <Routes>
                <Route 
                    path='/rewards/:id'
                    element={<TestWrapper />}>
                </Route>
            </Routes>
        </MemoryRouter>
    )

    expect(screen.getByRole('heading', { name: "Подтверждение покупки" })).toBeInTheDocument();

    const closeBtn = screen.getByRole('button', { name: "Закрыть диалог" });
    await user.click(closeBtn);

    expect(screen.queryByRole('heading', { name: "Подтверждение покупки" })).not.toBeInTheDocument();
});

test('Closes the dialog window when clicking the cancel button', async () => {
    const user = userEvent.setup();

    render (
        <MemoryRouter initialEntries={['/rewards/1']}>
            <Routes>
                <Route path='/rewards/:id' element={<TestWrapper />} />
            </Routes>
        </MemoryRouter>
    )

    expect(screen.getByRole('heading', { name: "Подтверждение покупки" })).toBeInTheDocument();

    const cancelBtn = screen.getByRole('button', { name: "Отмена" });
    await user.click(cancelBtn);

    expect(screen.queryByRole('heading', { name: "Подтверждение покупки" })).not.toBeInTheDocument();
})

test('Updates the balance and closes the dialog when user purchases the reward', async () => {
    const user = userEvent.setup();

    render (
        <MemoryRouter initialEntries={['/rewards/1']}>
            <Routes>
                <Route path='/rewards/:id' element={<TestWrapper />} />
            </Routes>
        </MemoryRouter>
    )

    expect(screen.getByText('12500 баллов')).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: "Подтвердить покупку" }));
    expect(screen.queryByRole('heading', { name: "Подтверждение покупки" })).not.toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Заявка успешно оформлена' })).toBeInTheDocument();
});

test('Updates the applications, operations and history after purchasing', async () => {
    const user = userEvent.setup();
    const reward = mockRewards.find((item) => item.id === 1);

    render (
        <MemoryRouter initialEntries={['/rewards/1']}>
            <Routes>
                <Route path='/rewards/:id' element={<TestWrapper />} />
            </Routes>
        </MemoryRouter>
    )

    await user.click(screen.getByRole('button', { name: "Подтвердить покупку" }));

    expect(screen.getByTestId('applications')).toHaveTextContent(reward!.title);
    expect(screen.getByTestId('operations')).toHaveTextContent(reward!.title);
    expect(screen.getByTestId('history')).toHaveTextContent(reward!.title);
});