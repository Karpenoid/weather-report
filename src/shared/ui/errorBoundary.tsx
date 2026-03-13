'use client'

import React, { Component, ReactNode } from 'react'

interface Props { children: ReactNode }
interface State { hasError: boolean }

export class ErrorBoundary extends Component<Props, State> {

    constructor(props: Props) {
        super(props)
        this.state = { hasError: false }
    }

    static getDerivedStateFromError() {
        return { hasError: true }
    }

    componentDidCatch(error: Error, errorInfo: React.ErrorInfo) {
        console.error("ErrorBoundary caught:", error, errorInfo)
    }

    render() {
        if (this.state.hasError) {
            return (
                <div className="p-6 border border-red-500/20 rounded-lg bg-red-50 text-red-600">
                    Something went wrong. Please refresh the page.
                </div>
            )
        }
        return this.props.children
    }
}