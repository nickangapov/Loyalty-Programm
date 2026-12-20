import { vi, test, expect, afterEach } from 'vitest';
import { cleanup, render, screen } from '@testing-library/react';
import { MemoryRouter, Routes, Route } from 'react-router-dom';
import userEvent from '@testing-library/user-event';
import { useState, type ContextType } from "react";
import { Context } from '../../Context/Context';
import { Tasks } from '../../pages/Tasks/Tasks';
import { TaskPage } from '../../pages/Tasks/TaskPage';
import { getTasks } from '../../api/tasks';

afterEach(() => {
    cleanup();
});

export const tasks = [
    {
        id: 1,
        title: "Покупайте у партнёров",
        descr: "Покажите карту участника перед оплатой — баллы появятся автоматически.",
        category: "персональное",
        bonus: 500,
        deadline: "19.09.2026"
    },
    {
        id: 2,
        title: "Заполните профиль",
        descr: "Добавьте дату рождения и интересы, чтобы получать персональные предложения.",
        category: "персональное",
        bonus: 342,
        deadline: "21.09.2026"
    },
    {
        id: 3,
        title: "Оставьте отзыв",
        descr: "Расскажите о последней покупке и помогите другим участникам программы.",
        category: "персональное",
        bonus: 800,
        deadline: "23.09.2026"
    },
    {
        id: 4,
        title: "Общая цель",
        descr: "Объединитесь с коллегами и наберите командой 10 000 бонусных баллов.",
        category: "командное",
        bonus: 1000,
        deadline: "25.09.2026"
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
        <MemoryRouter initialEntries={['/loyalty/tasks']}>
            <Context.Provider value={mockKontekst as unknown as ContextType<typeof Context>}>
                <Routes>
                    <Route path='/loyalty/tasks' element={<Tasks />} />
                    <Route path='/loyalty/tasks/:id' element={<TaskPage />} />
                </Routes>
            </Context.Provider>
        </MemoryRouter>
    )
};

test('loading and shows tasks after success loading', async () => {
    vi.mocked(getTasks).mockResolvedValue(tasks);
    render(<TestWrapper />);
    expect(screen.getByText('Загрузка заданий...')).toBeInTheDocument();
    
    const tasksList = await screen.findByRole('list');
    expect(tasksList).toBeInTheDocument();
    expect(screen.queryByText('Загрузка заданий...')).not.toBeInTheDocument();
});

test('shows an error message when there is no connect', async () => {
    vi.mocked(getTasks).mockRejectedValue(new Error('Connection timeout'));
    render(<TestWrapper />);
    expect(await screen.findByText('He удалось загрузить данные')).toBeInTheDocument();
});

test('updates the tasks list after button click', async () => {
    vi.mocked(getTasks)
            .mockRejectedValueOnce(new Error('Connection timeout'))
            .mockResolvedValueOnce(tasks);
    render(<TestWrapper />);

    const user = userEvent.setup();
    const retryBtn = await screen.findByRole('button', { name: "Повторить" });

    await user.click(retryBtn);
    const taskList = await screen.findByRole('list');
    expect(taskList).toBeInTheDocument();

    expect(getTasks).toHaveBeenCalledTimes(2);
});

test('try to filter tasks by category', async () => {
    vi.mocked(getTasks).mockResolvedValue(tasks);
    render(<TestWrapper />);

    const user = userEvent.setup();
    const select = screen.getByRole('combobox', { name: "taskSelect" });

    await user.selectOptions(select, 'all');
    await screen.findByRole('list');

    await user.selectOptions(select, 'personal');
    expect(screen.queryByText("Общая цель")).not.toBeInTheDocument();

    await user.selectOptions(select, 'team');
    expect(screen.queryByText("Покупайте у партнеров")).not.toBeInTheDocument();
});

test('reset filters', async () => {
    vi.mocked(getTasks).mockResolvedValue(tasks);
    render(<TestWrapper />);

    const user = userEvent.setup();
    const resetBtn = screen.getByRole('button', { name: "Сбросить фильтры" });
    const select = screen.getByRole('combobox', { name: "taskSelect" });

    await screen.findByRole('list');
    await user.selectOptions(select, 'personal');

    await user.click(resetBtn);
    expect(select).toHaveValue('all');
    expect(screen.getAllByRole('listitem')).toHaveLength(4);
});

test('shows a message when tasks list is empty', async () => {
    vi.mocked(getTasks).mockResolvedValue([]);
    render(<TestWrapper />);
    expect(await screen.findByText('Раздел пока пуст')).toBeInTheDocument();
});

test('go to the task page via the link and go back to tasks list', async () => {
    vi.mocked(getTasks).mockResolvedValue(tasks);
    render(<TestWrapper />);

    const taskTitle = await screen.findByText("Оставьте отзыв");
    const taskCardLink = taskTitle.closest('a');

    const user = userEvent.setup();

    await user.click(taskCardLink!);
    expect(screen.getByRole('link', { name: "Вернуться обратно" })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: "Участвовать" })).toBeInTheDocument();

    const backBtn = screen.getByRole('link', { name: "Вернуться обратно" });
    await user.click(backBtn);
    expect(await screen.findByRole('list')).toBeInTheDocument();
});