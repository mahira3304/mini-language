import { evaluateExpression } from "./evaluator.js"

export function interpreter(ast) {
    const memory = {}
    const functions = {}
    let output = ""

    function executeBlock(nodes) {
        for (let i = 0; i < nodes.length; i++) {
            const node = nodes[i]

            if (node.type === "if") {
                if (evaluateExpression(node.condition, memory)) {
                    executeBlock(node.body)
                } else if (node.elseBody) {
                    executeBlock(node.elseBody)
                }
            }

            else if (node.type === "variable") {
                memory[node.name] = evaluateExpression(node.value, memory)
            }

            else if (node.type === "print") {
                output += evaluateExpression(node.value, memory) + "\n"
            }

            else if (node.type === "while") {
                let safety = 0
                while (evaluateExpression(node.condition, memory)) {
                    executeBlock(node.body)
                    safety++
                    if (safety > 10000) throw new Error("Infinite loop detected")
                }
            }

            else if (node.type === "for") {
                let start = evaluateExpression(node.start, memory)
                let end = evaluateExpression(node.end, memory)
                let safety = 0

                for (memory[node.variable] = start; memory[node.variable] <= end; memory[node.variable]++) {
                    executeBlock(node.body)
                    safety++
                    if (safety > 10000) throw new Error("Infinite loop detected")
                }
            }

            else if (node.type === "function") {
                functions[node.name] = node.body
            }

            else if (node.type === "call") {
                const body = functions[node.name]
                if (body) {
                    executeBlock(body)
                } else {
                    throw new Error("Unknown function " + node.name)
                }
            }

            else if (node.type === "return") {
                return
            }
        }
    }

    executeBlock(ast)
    return output
}