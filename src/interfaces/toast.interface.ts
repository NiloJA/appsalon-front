export interface Toast {
    open(options: {
        message: string
        type?: string
    }): void
}
