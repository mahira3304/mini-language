export function parser(lines) {
    let i = 0

    function parseBlock() {
        const body = []
        i++

        while (i < lines.length && lines[i] !== "END" && lines[i] !== "ELSE") {
            body.push(parseLine())
            i++
        }

        return body
    }

    function parseLine() {
        const line = lines[i]

        if (line.startsWith("SET ")) {
            const [name, ...rest] = line.slice(4).trim().split("=")
            return {
                type: "variable",
                name: name.trim(),
                value: rest.join("=").trim()
            }
        }

        if (line.startsWith("SHOW ")) {
            return {
                type: "print",
                value: line.slice(5).trim()
            }
        }

        if (line.startsWith("IF ")) {
            const condition = line.slice(3).trim()
            const body = parseBlock()

            let elseBody = null

            if (lines[i] === "ELSE") {
                elseBody = parseBlock()
            }

            return { type: "if", condition, body, elseBody }
        }

        if (line === "END") {
            return { type: "end" }
        }

        if (line.startsWith("WHILE ")) {
            const condition = line.slice(6).trim()
            const body = parseBlock()
            return { type: "while", condition, body }
        }

        if (line.startsWith("FOR ")) {
            const [variable, start, end] = line.slice(4).trim().split(" ")
            const body = parseBlock()
            return { type: "for", variable, start, end, body }
        }

        if (line.startsWith("FUNCTION ")) {
            const name = line.slice(9).trim()
            const body = parseBlock()
            return { type: "function", name, body }
        }

        if (line.startsWith("CALL ")) {
            return { type: "call", name: line.slice(5).trim() }
        }

        if (line.startsWith("RETURN ")) {
            return { type: "return", value: line.slice(7).trim() }
        }

        throw new Error("Unknown statement " + line)
    }

    const ast = []

    while (i < lines.length) {
        const node = parseLine()
        if (node.type !== "end") {
            ast.push(node)
        }
        i++
    }

    return ast
}