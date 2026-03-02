export function lexer(input) {
    return input
        .split("\n")
        .map(line => line.trim())
        .filter(line => line.length > 0)
}