export function evaluateExpression(expression, memory) {
    expression = expression.trim()

    if (
        (expression.startsWith('"') && expression.endsWith('"')) ||
        (expression.startsWith("'") && expression.endsWith("'"))
    ) {
        return expression.slice(1, -1)
    }

    if (expression === "true") return true;
    if (expression === "false") return false;

    if (memory[expression] !== undefined) {
        return memory[expression]
    }

    if (!isNaN(expression)) {
        return Number(expression)
    }

    const tokens = expression.match(/[a-zA-Z_][a-zA-Z0-9_]*|\d+|==|!=|[+\-*/<>]/g)

    if (!tokens) {
        throw new Error("Invalid expression " + expression);
    }

    const values = tokens.map(token =>
        memory[token] ?? (isNaN(token) ? token : Number(token))
    );

    const precedenceLevels = [
        ["*", "/"],
        ["+", "-"],
        [">", "<"],
        ["==", "!="]
    ];

    for (let operators of precedenceLevels) {
        for (let i = 0; i < values.length; i++) {
            if (operators.includes(values[i])) {
                const operator = values[i]
                const left = values[i - 1]
                const right = values[i + 1]

                let result;

                switch (operator) {
                    case "*": result = left * right; break;
                    case "/": result = left / right; break;
                    case "+": result = left + right; break;
                    case "-": result = left - right; break;
                    case ">": result = left > right; break;
                    case "<": result = left < right; break;
                    case "==": result = left == right; break;
                    case "!=": result = left != right; break;
                }

                values.splice(i - 1, 3, result)
                i--
            }
        }
    }

    return values[0]
}