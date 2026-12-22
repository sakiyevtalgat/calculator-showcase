// Упрощённый пример: модель выбирает функцию, расчёт выполняет код.
export const depositPlanTool = {
  functionDeclarations: [{
    name: "deposit_planning",
    description: "Считает, за сколько месяцев накопится нужная сумма",
    parameters: {
      type: "OBJECT",
      properties: {
        targetAmount: { type: "NUMBER" },
        monthly: { type: "NUMBER" },
      },
      required: ["targetAmount", "monthly"],
    },
  }],
};

// Аргументы модели не считаются надёжными и проверяются.
export function depositPlan(args: { targetAmount?: unknown; monthly?: unknown }) {
  const target = Number(args.targetAmount);
  const monthly = Number(args.monthly);
  if (!Number.isFinite(target) || !Number.isFinite(monthly) || target <= 0 || monthly <= 0) {
    return { error: "Нужны положительные числа" };
  }
  // Без вознаграждения и госпремии: в проекте формула полнее.
  return { monthsNeeded: Math.ceil(target / monthly) };
}
