import { render, screen, waitFor } from "@testing-library/react"; // Добавлен waitFor
import userEvent from "@testing-library/user-event";
import App from "./App";

describe("Todo App", () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it("adds a task", async () => {
    const user = userEvent.setup();
    render(<App />);

    const input = screen.getByPlaceholderText("What needs to be done?");
    await user.type(input, "Test task{Enter}");

    expect(screen.getByText("Test task")).toBeInTheDocument();
    expect(screen.getByText(/1 item left/)).toBeInTheDocument();
  });

  it("toggles task completed and clears it", async () => {
  const user = userEvent.setup();
  render(<App />);

  const input = screen.getByPlaceholderText("What needs to be done?");
  await user.type(input, "Task 1{Enter}");
  await user.type(input, "Task 2{Enter}");

  // Находим чекбокс именно для Task 1
  const task1Item = screen.getByText("Task 1").closest("li");
  const task1Checkbox = task1Item?.querySelector("input[type='checkbox']");
  await user.click(task1Checkbox!);

  expect(screen.getByText(/1 item left/)).toBeInTheDocument();

  await user.click(screen.getByText("Clear completed"));
  
  await waitFor(() => {
    expect(screen.queryByText("Task 1")).not.toBeInTheDocument();
  });
});
});
