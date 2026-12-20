import { vi, test, expect, afterEach } from 'vitest';
import { cleanup, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter, Routes, Route } from 'react-router-dom';
import { useState, type ContextType } from "react";
import { Context } from '../../Context/Context';
import { Tasks } from '../../pages/Tasks/Tasks';
import { TaskPage } from '../../pages/Tasks/TaskPage';
import { getTasks } from '../../api/tasks';

afterEach(() => {
    cleanup();
});

export const taskItem = [
    {
        id: 1,
        title: "Покупайте у партнёров",
        descr: "Покажите карту участника перед оплатой — баллы появятся автоматически.",
        category: "персональное",
        bonus: 500,
        deadline: "19.09.2026"
    }
]

vi.mock("../../api/tasks", () => {
    return {
        getTasks: vi.fn(),
    }
});

vi.mock("../../api/tasks", async (importOriginal) => {
    const actual = await importOriginal<typeof import("../../api/tasks")>();

    return {
        ...actual,
        getTasks: vi.fn(),
    };
});

function TestWrapper() {
    const [balance, setBalance] = useState(12500);
    const [operations, setOperations] = useState([]);
    const [applications, setApplications] = useState([]);
    const [history, setHistory] = useState([]);
    const [dialog, setDialog] = useState(false);
    const [success, setSuccess] = useState(false);
    const [selectedTask, setSelectedTask] = useState(null);

    const mockKontekst = {
        balance,
        setBalance,
        operations,
        setOperations,
        applications,
        setApplications,
        history,
        setHistory,
        dialog,
        setDialog,
        success,
        setSuccess,
        selectedTask,
        setSelectedTask
    };

    return (
        <MemoryRouter initialEntries={['/loyalty/tasks/1']}>
            <Context.Provider value={mockKontekst as unknown as ContextType<typeof Context>}>
                <Routes>
                    <Route path='/loyalty/tasks' element={<Tasks />} />
                    <Route path='/loyalty/tasks/:id' element={<TaskPage />} />
                </Routes>
                <pre data-testid="balance-test">{JSON.stringify(balance, null, 2)}</pre>
                <pre data-testid="operations-test">{JSON.stringify(operations, null, 2)}</pre>
                <pre data-testid="applications-test">{JSON.stringify(applications, null, 2)}</pre>
                <pre data-testid="history-test">{history.length}</pre>
            </Context.Provider>
        </MemoryRouter>
    )
};

test("opens the dialog window after clicking participate button and confirms the participation", async () => {
    render(<TestWrapper />);

    const user = userEvent.setup();
    const participateBtn = screen.getByRole('button', { name: "Участвовать" });
    await user.click(participateBtn);
    expect(screen.getByText('Подтвердите участие в задании')).toBeInTheDocument();

    const confirmBtn = screen.getByRole('button', { name: "Подтвердить участие" });
    await user.click(confirmBtn);
    expect(screen.getByText('Заявка успешно оформлена'));
    expect(screen.getByRole('link', { name: "Перейти к истории активностей" })).toBeInTheDocument();
});

test('updates the balance, operations, applications and history', async () => {
    render(<TestWrapper />);

    const user = userEvent.setup();
    const participateBtn = screen.getByRole('button', { name: "Участвовать" });
    await user.click(participateBtn);

    const confirmBtn = screen.getByRole('button', { name: "Подтвердить участие" });
    await user.click(confirmBtn);

    expect(screen.getByTestId('balance-test')).toHaveTextContent('13000');
    expect(screen.getByTestId('operations-test')).toHaveTextContent('"balls": 500');
    expect(screen.getByTestId('applications-test')).toHaveTextContent('Покупайте у партнёров');
    expect(screen.getByTestId('history-test')).toHaveTextContent('1');
});

test('closes dialog window after clicking ❌', async () => {
    render(<TestWrapper />);
    const user = userEvent.setup();

    const participateBtn = screen.getByRole('button', { name: "Участвовать" });
    await user.click(participateBtn);
    expect(screen.getByText('Подтвердите участие в задании')).toBeInTheDocument();

    const cross = screen.getByRole('button', { name: "Закрыть окно" });
    await user.click(cross);
    expect(screen.queryByText('Подтвердите участие в задании')).not.toBeInTheDocument();
});

test('closes dialog window after clicking the close button', async () => {
    render(<TestWrapper />);

    const user = userEvent.setup();

    const participateBtn = screen.getByRole('button', { name: "Участвовать" });
    await user.click(participateBtn);
    expect(screen.getByText('Подтвердите участие в задании')).toBeInTheDocument();

    const closeBtn = screen.getByRole('button', { name: "Закрыть" });
    await user.click(closeBtn);
    expect(screen.queryByText('Подтвердите участие в задании')).not.toBeInTheDocument();
});

test('go back to tasks list', async () => {
    vi.mocked(getTasks).mockResolvedValue(taskItem);
    render(<TestWrapper />);

    const user = userEvent.setup();

    const backBtn = screen.getByRole('link', { name: "Вернуться обратно" });
    await user.click(backBtn);
    expect(await screen.findByRole('list')).toBeInTheDocument();
});

test('returns to tasks list after clicking "Вернуться назад"', async () => {
    render(<TestWrapper />);

    const user = userEvent.setup();
    const backLink = screen.getByRole('link', { name: "← Вернуться назад" });
    await user.click(backLink);
    expect(await screen.findByRole('list')).toBeInTheDocument();
});