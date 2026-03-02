import { lexer } from "./src/lexer.js"
import { parser } from "./src/parser.js"
import { interpreter } from "./src/interpreter.js"

const runBtn = document.getElementById("run")
const editor = document.getElementById("editor")
const outputDiv = document.getElementById("output")

runBtn.addEventListener("click", () => {
    const code = editor.value

    try {
        const tokens = lexer(code)
        const ast = parser(tokens)
        const result = interpreter(ast)

        outputDiv.textContent = result
    } catch (error) {
        outputDiv.textContent = "Error: " + error.message
    }
});